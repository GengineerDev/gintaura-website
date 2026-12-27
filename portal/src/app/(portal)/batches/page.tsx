import { ActionForm } from "@/components/action-form";
import { Card, Empty, Field, Table, TextInput, TextLink, Title, inputStyle } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import { database } from "@/lib/supabase";
import { type BatchRow, formatDay } from "@/lib/types";
import { createBatch } from "../actions";

export const metadata = { title: "Batches" };

export default async function BatchesPage() {
  const { role } = await requireAccess();
  const db = await database();
  const [batches, products] = await Promise.all([
    db.from("batch_summary").select().order("made_on", { ascending: false }).order("code").limit(200).overrideTypes<BatchRow[]>(),
    db.from("products").select("id, name").order("name"),
  ]);
  if (batches.error || products.error) throw new Error("Batches could not be loaded.");
  return (
    <>
      <Title>Batches</Title>
      {role === "administrator" && (
        <Card className="mb-6">
          <h2 className="mb-4">New batch</h2>
          <ActionForm action={createBatch} submit="Create batch" className="grid items-end gap-4 sm:grid-cols-2">
            <Field label="Product">
              <select name="product" required defaultValue="" className={inputStyle}>
                <option value="" disabled>Choose a product</option>
                {products.data.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            </Field>
            <Field label="Production date"><TextInput type="date" name="made_on" required /></Field>
            <Field label="Expiry date, if confirmed"><TextInput type="date" name="expires_on" /></Field>
          </ActionForm>
          <p className="mt-2 text-sm">Dates cannot be changed later, because they are printed on stickers.</p>
        </Card>
      )}
      {batches.data.length === 0 ? <Empty>No batches yet.</Empty> : (
        <Table head={["Batch", "Product", "Made", "Expires", "Available", "On hold", "Damaged", "Left the farm", "Not received yet"]}>
          {batches.data.map((batch) => (
            <tr key={batch.id}>
              <td className="whitespace-nowrap"><TextLink href={`/batches/${batch.id}`}>{batch.code}</TextLink></td>
              <td className="min-w-44">{batch.product}</td>
              <td className="whitespace-nowrap">{formatDay(batch.made_on)}</td>
              <td className="whitespace-nowrap">{batch.expires_on ? formatDay(batch.expires_on) : "Not recorded"}</td>
              <td className="font-semibold text-forest">{batch.available}</td>
              <td>{batch.on_hold}</td>
              <td>{batch.damaged}</td>
              <td>{batch.released}</td>
              <td>{batch.not_received}</td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
