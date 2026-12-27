import { createHmac } from "node:crypto";
import type { Server } from "node:http";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import pg from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { readCode } from "../src/lib/codes";
import { localKey, startGateway } from "./gateway.mts";

// Runs against test/local-stack.sh, freshly started: ./test/local-stack.sh up
const url = "http://127.0.0.1:54340";
const password = "a-long-test-password";
const options = { auth: { persistSession: false, autoRefreshToken: false } };
const db = new pg.Pool({ connectionString: "postgres://postgres:local@127.0.0.1:54329/postgres" });
let gateway: Server;

const client = () => createClient(url, localKey("anon"), options);

/** The number an authenticator app would show. */
function authenticatorCode(secret: string): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const bits = [...secret].map((c) => alphabet.indexOf(c).toString(2).padStart(5, "0")).join("");
  const key = Buffer.from(bits.match(/.{8}/g)!.map((byte) => parseInt(byte, 2)));
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30_000)));
  const hash = createHmac("sha1", key).update(counter).digest();
  const number = hash.readUInt32BE(hash[19] & 15) & 0x7fffffff;
  return String(number % 1_000_000).padStart(6, "0");
}

async function createLogin(email: string) {
  const service = createClient(url, localKey("service_role"), options);
  const { error } = await service.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
}

async function signIn(email: string): Promise<SupabaseClient> {
  const person = client();
  const { error } = await person.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return person;
}

async function call<T = unknown>(who: SupabaseClient, name: string, args: object): Promise<T> {
  const { data, error } = await who.rpc(name, args);
  if (error) throw new Error(error.message);
  return data as T;
}

type Outcome = { code: string; outcome: string };
const move = (who: SupabaseClient, codes: string[], to: string, note: string | null = null) =>
  call<Outcome[]>(who, "move_packages", { p_codes: codes, p_to_state: to, p_note: note });

let admin: SupabaseClient, manager: SupabaseClient, farm: SupabaseClient, stranger: SupabaseClient;
let productId: string, otherProductId: string, sizeId: string, batchId: string;
let codes: string[];

beforeAll(async () => {
  gateway = startGateway(54340);
  // The first administrator is added by hand, as the setup guide describes.
  await db.query(
    "insert into people (email, full_name, role) values ('admin@example.com', 'Test Admin', 'administrator')",
  );
  for (const name of ["admin", "manager", "farm", "stranger"]) await createLogin(`${name}@example.com`);
  [admin, stranger] = await Promise.all([signIn("admin@example.com"), signIn("stranger@example.com")]);
});

afterAll(async () => {
  gateway.close();
  await db.end();
});

describe("signing in", () => {
  it("gives an administrator nothing until the second step is done", async () => {
    const { data } = await admin.rpc("my_access").single<{ needs_second_step: boolean }>();
    expect(data?.needs_second_step).toBe(true);
    expect((await admin.from("products").select()).data).toEqual([]);
    await expect(call(admin, "save_product", { p_id: null, p_name: "X", p_batch_prefix: "XX" })).rejects.toThrow(/permission/);

    const enrolled = await admin.auth.mfa.enroll({ factorType: "totp" });
    const verified = await admin.auth.mfa.challengeAndVerify({
      factorId: enrolled.data!.id,
      code: authenticatorCode(enrolled.data!.totp!.secret),
    });
    expect(verified.error).toBeNull();
    expect((await admin.from("products").select()).data).toHaveLength(4);
  });

  it("shows nothing to a login that is not on the people list, or to visitors", async () => {
    for (const who of [stranger, client()]) {
      for (const table of ["people", "products", "package_sizes", "batches", "sticker_sheets", "packages",
        "movements", "audit_log", "stock_summary", "batch_summary", "package_details", "movement_history"]) {
        expect((await who.from(table).select()).data ?? [], table).toEqual([]);
      }
      await expect(call(who, "create_batch", { p_product_id: null, p_made_on: null, p_expires_on: null })).rejects.toThrow();
    }
  });

  it("links people when they are added, and refuses to lose the last administrator", async () => {
    const add = (email: string, role: string) =>
      call(admin, "save_person", { p_id: null, p_email: email, p_full_name: `Test ${role}`, p_role: role, p_active: true });
    await add("Manager@Example.com", "management");
    await add("farm@example.com", "plantation");
    [manager, farm] = await Promise.all([signIn("manager@example.com"), signIn("farm@example.com")]);
    expect((await farm.from("products").select()).data).toHaveLength(4);
    expect((await farm.from("people").select()).data).toHaveLength(1);
    expect((await manager.from("people").select()).data).toHaveLength(3);

    const { data } = await admin.from("people").select().eq("role", "administrator").single();
    await expect(
      call(admin, "save_person", { p_id: data.id, p_email: "", p_full_name: "Test", p_role: "management", p_active: true }),
    ).rejects.toThrow(/at least one active administrator/);
  });
});

describe("batches and stickers", () => {
  it("numbers batches by product, date and run", async () => {
    const { data } = await admin.from("products").select().order("batch_prefix");
    otherProductId = data![0].id;
    productId = data!.find((product) => product.batch_prefix === "PW").id;
    const make = () => call<string>(admin, "create_batch", { p_product_id: productId, p_made_on: "2027-01-15", p_expires_on: null });
    [batchId] = await Promise.all([make(), make()]);
    const batches = await admin.from("batches").select("code").order("code");
    expect(batches.data?.map(({ code }) => code)).toEqual(["PW-270115-01", "PW-270115-02"]);
  });

  it("makes valid, unique codes for the right product only", async () => {
    const size = (p_product_id: string) =>
      call<string>(admin, "save_size", { p_id: null, p_product_id, p_label: "Test pack", p_low_stock_limit: 5 });
    sizeId = await size(productId);
    const wrongSize = await size(otherProductId);
    await expect(call(admin, "create_stickers", { p_batch_id: batchId, p_size_id: wrongSize, p_quantity: 5 })).rejects.toThrow(/belongs/);
    await call(admin, "create_stickers", { p_batch_id: batchId, p_size_id: sizeId, p_quantity: 500 });
    codes = (await admin.from("packages").select("code").order("id")).data!.map(({ code }) => code);
    expect(new Set(codes).size).toBe(500);
    for (const code of codes) expect(readCode(code)).toBe(code);
  });

  it("lets only administrators do this", async () => {
    for (const who of [manager, farm]) {
      await expect(call(who, "create_stickers", { p_batch_id: batchId, p_size_id: sizeId, p_quantity: 1 })).rejects.toThrow(/permission/);
      await expect(call(who, "save_person", { p_id: null, p_email: "x@y.z", p_full_name: "X", p_role: "administrator", p_active: true })).rejects.toThrow(/permission/);
    }
  });
});

describe("stock", () => {
  const available = async () =>
    (await manager.from("stock_summary").select("available").eq("size_id", sizeId).single()).data!.available;

  it("counts a package only once it is received, and only once", async () => {
    expect(await available()).toBe(0);
    const first = await move(farm, [...codes.slice(0, 10), "GTA-2222-2222"], "available");
    expect(first.filter(({ outcome }) => outcome === "saved")).toHaveLength(10);
    expect(first).toContainEqual({ code: "GTA-2222-2222", outcome: "not_found" });
    const again = await move(farm, codes.slice(0, 10), "available");
    expect(again.every(({ outcome }) => outcome === "unchanged")).toBe(true);
    expect(await available()).toBe(10);
  });

  it("asks for a reason and keeps plantation staff to their own steps", async () => {
    expect((await move(farm, [codes[0]], "damaged"))[0].outcome).toBe("needs_note");
    expect((await move(farm, [codes[0]], "on_hold", "Torn bag"))[0].outcome).toBe("saved");
    expect((await move(farm, [codes[0]], "available", "Looks fine"))[0].outcome).toBe("not_allowed");
    expect((await move(farm, [codes[1]], "released", "Sold"))[0].outcome).toBe("not_allowed");
    expect((await move(farm, [codes[499]], "void", "Misprint"))[0].outcome).toBe("not_allowed");
    await expect(move(manager, [codes[1]], "damaged", "x")).rejects.toThrow(/permission/);
    expect((await move(admin, [codes[0]], "available", "Checked"))[0].outcome).toBe("saved");
  });

  it("never brings back a void sticker", async () => {
    expect((await move(admin, [codes[499]], "void", "Misprint"))[0].outcome).toBe("saved");
    expect((await move(admin, [codes[499]], "available", "Reuse"))[0].outcome).toBe("not_allowed");
    expect((await move(admin, [codes[2]], "printed", "Undo"))[0].outcome).toBe("not_allowed");
  });

  it("records one movement when many people scan the same packages at once", async () => {
    const batch = codes.slice(100, 200);
    const results = await Promise.all(
      Array.from({ length: 12 }, (_, i) => move(i % 2 ? farm : admin, i % 3 ? batch : [...batch].reverse(), "available")),
    );
    expect(results.flat().filter(({ outcome }) => outcome === "saved")).toHaveLength(100);
    expect(await available()).toBe(110);
  });

  it("always matches the movement history", async () => {
    const { rows } = await db.query(`
      select k.code from packages k
      left join lateral (select to_state from movements where package_id = k.id order by id desc limit 1) m on true
      where k.state <> coalesce(m.to_state, 'printed')`);
    expect(rows).toEqual([]);
  });
});

describe("protecting the records", () => {
  it("refuses every direct change, even by an administrator", async () => {
    for (const who of [admin, manager, farm, stranger]) {
      for (const table of ["people", "products", "package_sizes", "batches", "sticker_sheets", "packages", "movements", "audit_log"]) {
        expect((await who.from(table).insert({}).select()).error?.code, `${table} insert`).toBe("42501");
        expect((await who.from(table).delete().not("id", "is", null)).error?.code, `${table} delete`).toBe("42501");
      }
      expect((await who.from("packages").update({ state: "available" }).eq("code", codes[300])).error?.code).toBe("42501");
      expect((await who.from("people").update({ role: "administrator" }).not("id", "is", null)).error?.code).toBe("42501");
    }
  });

  it("keeps history unchangeable even for the database owner", async () => {
    for (const statement of ["delete from movements", "update audit_log set action = 'x'", "truncate movements"]) {
      await expect(db.query(statement)).rejects.toThrow(/History cannot be changed/);
    }
  });

  it("shows the audit log only to administrators, with names attached", async () => {
    expect((await farm.from("audit_log").select()).data).toEqual([]);
    expect((await manager.from("audit_log").select()).data).toEqual([]);
    const { data } = await admin.from("audit_log").select().eq("table_name", "batches");
    expect(data).toHaveLength(2);
    expect(data![0].person_id).not.toBeNull();
  });

  it("locks out a person as soon as they are switched off", async () => {
    const { data } = await admin.from("people").select().eq("email", "farm@example.com").single();
    await call(admin, "save_person", { p_id: data.id, p_email: "", p_full_name: data.full_name, p_role: "plantation", p_active: false });
    expect((await farm.from("products").select()).data).toEqual([]);
    await expect(move(farm, [codes[400]], "available")).rejects.toThrow(/permission/);
  });

  it("gives visitors and logins no function they should not have", async () => {
    const { rows } = await db.query(`
      select p.oid::regprocedure::text as name from pg_proc p
      where p.pronamespace in ('public'::regnamespace, 'app'::regnamespace)
        and has_function_privilege('anon', p.oid, 'execute')`);
    expect(rows).toEqual([]);
  });
});
