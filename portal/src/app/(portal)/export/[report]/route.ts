import { requireAccess } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { database } from "@/lib/supabase";
import { type MovementRow, type StockRow, formatMoment, stateNames } from "@/lib/types";

const PAGE = 1000;

async function stock() {
  const { data, error } = await (await database())
    .from("stock_summary").select().order("product").order("size").overrideTypes<StockRow[]>();
  if (error) throw new Error("Stock could not be exported.");
  return toCsv(
    ["Product", "Size", "Available", "On hold", "Damaged", "Missing", "Left the farm", "Not received yet"],
    data.map((r) => [r.product, r.size, r.available, r.on_hold, r.damaged, r.missing, r.released, r.not_received]),
  );
}

async function movements() {
  const db = await database();
  const all: MovementRow[] = [];
  for (let last = 0; ; last = all.at(-1)!.id) {
    const { data, error } = await db
      .from("movement_history").select().gt("id", last).order("id").limit(PAGE).overrideTypes<MovementRow[]>();
    if (error) throw new Error("The history could not be exported.");
    all.push(...data);
    if (data.length < PAGE) break;
  }
  return toCsv(
    ["When (Philippine time)", "Package", "Batch", "Product", "Size", "From", "To", "Reason", "Who"],
    all.map((m) => [formatMoment(m.made_at), m.code, m.batch, m.product, m.size, stateNames[m.from_state], stateNames[m.to_state], m.note, m.person]),
  );
}

export async function GET(_: Request, { params }: RouteContext<"/export/[report]">) {
  await requireAccess("administrator", "management");
  const { report } = await params;
  const csv = report === "stock" ? await stock() : report === "movements" ? await movements() : null;
  if (csv === null) return new Response("Not found", { status: 404 });
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila" }).format(new Date());
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="gintaura-${report}-${today}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
