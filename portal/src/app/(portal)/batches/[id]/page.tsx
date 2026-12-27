import { notFound } from "next/navigation";
import { ActionForm } from "@/components/action-form";
import { Card, Empty, Field, Table, TextInput, TextLink, Title, inputStyle } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import { database } from "@/lib/supabase";
import { type BatchRow, formatDay, formatMoment } from "@/lib/types";
import { createStickers } from "../../actions";

export const metadata = { title: "Batch" };

type Sheet = { id: string; quantity: number; created_at: string; package_sizes: { label: string } };

export default async function BatchPage({ params }: PageProps<"/batches/[id]">) {
  const { role } = await requireAccess();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const db = await database();
  const { data: batch, error } = await db.from("batch_summary").select().eq("id", id).maybeSingle<BatchRow>();
  if (error) throw new Error("The batch could not be loaded.");
  if (!batch) notFound();
  const [sheets, sizes] = await Promise.all([
    db.from("sticker_sheets").select("id, quantity, created_at, package_sizes!sticker_sheets_size_id_product_id_fkey(label)").eq("batch_id", id).order("created_at").overrideTypes<Sheet[], { merge: false }>(),
    db.from("package_sizes").select("id, label").eq("product_id", batch.product_id).order("label"),
  ]);
  if (sheets.error || sizes.error) throw new Error("The batch could not be loaded.");
  const facts = [
    ["Made", formatDay(batch.made_on)],
    ["Expires", batch.expires_on ? formatDay(batch.expires_on) : "Not recorded"],
    ["Available", batch.available],
    ["On hold", batch.on_hold],
    ["Damaged", batch.damaged],
    ["Missing", batch.missing],
    ["Left the farm", batch.released],
    ["Not received yet", batch.not_received],
  ] as const;
  return (
    <>
      <Title>{batch.code}</Title>
      <p className="-mt-4 mb-5">{batch.product}</p>
      <Card className="mb-6">
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {facts.map(([name, value]) => (
            <div key={name}><dt className="text-sm">{name}</dt><dd className="text-lg font-semibold text-forest">{value}</dd></div>
          ))}
        </dl>
      </Card>
      {role === "administrator" && (
        <Card className="mb-6">
          <h2 className="mb-4">Make stickers</h2>
          {sizes.data.length === 0 ? <p>This product has no sizes yet. <TextLink href="/products">Add a size</TextLink></p> : (
            <ActionForm action={createStickers.bind(null, batch.id)} submit="Make stickers" className="grid items-end gap-4 sm:grid-cols-2">
              <Field label="Size">
                <select name="size" required className={inputStyle}>
                  {sizes.data.map(({ id: size, label }) => <option key={size} value={size}>{label}</option>)}
                </select>
              </Field>
              <Field label="Number of packages"><TextInput type="number" name="quantity" min={1} max={500} required /></Field>
            </ActionForm>
          )}
        </Card>
      )}
      <h2 className="mb-3">Sticker sheets</h2>
      {sheets.data.length === 0 ? <Empty>No stickers yet.</Empty> : (
        <Table head={["Made", "Size", "Stickers", "Print"]}>
          {sheets.data.map((sheet) => (
            <tr key={sheet.id}>
              <td>{formatMoment(sheet.created_at)}</td>
              <td>{sheet.package_sizes.label}</td>
              <td>{sheet.quantity}</td>
              <td><TextLink href={`/sheets/${sheet.id}`}>Open</TextLink></td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
