import { Card, Empty, Table, TextLink, Title } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import { database } from "@/lib/supabase";
import type { BatchRow, StockRow } from "@/lib/types";
import { formatDay } from "@/lib/types";

export const metadata = { title: "Stock" };

const WARNING_DAYS = 90;

export default async function StockPage() {
  const access = await requireAccess();
  const db = await database();
  const [stock, batches] = await Promise.all([
    db.from("stock_summary").select().order("product").order("size").overrideTypes<StockRow[]>(),
    db.from("batch_summary").select().not("expires_on", "is", null).gt("available", 0).order("expires_on").overrideTypes<BatchRow[]>(),
  ]);
  if (stock.error || batches.error) throw new Error("Stock could not be loaded.");

  const low = stock.data.filter(({ available, low_stock_limit }) => low_stock_limit !== null && available <= low_stock_limit);
  // eslint-disable-next-line react-hooks/purity -- this page is rendered fresh for every request
  const limit = new Date(Date.now() + WARNING_DAYS * 86_400_000).toISOString().slice(0, 10);
  const expiring = batches.data.filter(({ expires_on }) => expires_on! <= limit);
  const canExport = access.role !== "plantation";

  return (
    <>
      <Title action={canExport && <a download href="/export/stock" className="font-semibold underline underline-offset-4">Download CSV</a>}>
        Stock
      </Title>
      {(low.length > 0 || expiring.length > 0) && (
        <Card className="mb-6 border-l-4 border-gold">
          <h2 className="mb-2">Needs attention</h2>
          <ul className="list-disc space-y-1 pl-5">
            {low.map((row) => (
              <li key={row.size_id}>
                {row.product}, {row.size}: {row.available} left
              </li>
            ))}
            {expiring.map((batch) => (
              <li key={batch.id}>
                Batch <TextLink href={`/batches/${batch.id}`}>{batch.code}</TextLink>: {batch.available} packages expire{" "}
                {formatDay(batch.expires_on!)}
              </li>
            ))}
          </ul>
        </Card>
      )}
      {stock.data.length === 0 ? (
        <Empty>
          No package sizes yet.{" "}
          {access.role === "administrator" ? <TextLink href="/products">Add a size</TextLink> : "An administrator adds them first."}
        </Empty>
      ) : (
        <Table head={["Product", "Available", "On hold", "Damaged", "Missing", "Left the farm", "Not received yet"]}>
          {stock.data.map((row) => (
            <tr key={row.size_id}>
              <td className="min-w-44">
                <strong>{row.product}</strong>
                <br />
                {row.size}
              </td>
              <td className="text-xl font-semibold text-forest">{row.available}</td>
              <td>{row.on_hold}</td>
              <td>{row.damaged}</td>
              <td>{row.missing}</td>
              <td>{row.released}</td>
              <td>{row.not_received}</td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
