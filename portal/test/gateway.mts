// Local testing only. Joins the login and data services at one address, as Supabase does.
import { createHmac } from "node:crypto";
import { createServer, request } from "node:http";

const secret = "local-testing-secret-that-is-at-least-32-characters";
const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");

/** Makes a key for the throwaway test stack. */
export function localKey(role: "anon" | "service_role"): string {
  const body = `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ role, exp: 4_000_000_000 })}`;
  return `${body}.${createHmac("sha256", secret).update(body).digest("base64url")}`;
}

export function startGateway(port = 54330) {
  return createServer((incoming, outgoing) => {
    const [, service, version, ...rest] = (incoming.url ?? "").split("/");
    const target = { auth: 54331, rest: 54332 }[service];
    if (!target || version !== "v1") return void outgoing.writeHead(404).end();
    const headers = { ...incoming.headers };
    headers.authorization ??= `Bearer ${incoming.headers.apikey}`;
    const forward = request(
      { host: "127.0.0.1", port: target, method: incoming.method, path: `/${rest.join("/")}`, headers },
      (reply) => {
        outgoing.writeHead(reply.statusCode ?? 502, reply.headers);
        reply.pipe(outgoing);
      },
    );
    forward.on("error", () => outgoing.writeHead(502).end());
    incoming.pipe(forward);
  }).listen(port, "127.0.0.1");
}

if (process.argv[1]?.endsWith("gateway.mts")) {
  startGateway();
  console.log(`SUPABASE_URL=http://127.0.0.1:54330\nSUPABASE_PUBLISHABLE_KEY=${localKey("anon")}`);
}
