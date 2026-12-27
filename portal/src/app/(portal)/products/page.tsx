import { ActionForm } from "@/components/action-form";
import { Card, Field, TextInput, Title } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import { database } from "@/lib/supabase";
import { saveProduct, saveSize } from "../actions";

export const metadata = { title: "Products" };

type Product = {
  id: string;
  name: string;
  batch_prefix: string;
  package_sizes: { id: string; label: string; low_stock_limit: number | null }[];
};

export default async function ProductsPage() {
  await requireAccess("administrator");
  const { data, error } = await (await database())
    .from("products").select("id, name, batch_prefix, package_sizes(id, label, low_stock_limit)").order("name").overrideTypes<Product[], { merge: false }>();
  if (error) throw new Error("Products could not be loaded.");
  return (
    <>
      <Title>Products and sizes</Title>
      <p className="mb-6 max-w-[65ch]">
        A size name is printed on stickers and cannot be changed later. Add a size only after its packaging is confirmed.
      </p>
      <div className="space-y-6">
        {data.map((product) => (
          <Card key={product.id}>
            <h2>{product.name}</h2>
            <p className="mb-4 text-sm">Batch codes start with {product.batch_prefix}</p>
            {product.package_sizes.map((size) => (
              <ActionForm key={size.id} action={saveSize} submit="Save limit" quiet className="mb-3 flex flex-wrap items-end gap-3 border-t border-forest/15 pt-3">
                <input type="hidden" name="id" value={size.id} />
                <p className="min-w-36 self-center font-semibold">{size.label}</p>
                <Field label="Warn me at or below"><TextInput type="number" name="limit" min={0} defaultValue={size.low_stock_limit ?? ""} /></Field>
              </ActionForm>
            ))}
            <details className="mt-3">
              <summary className="cursor-pointer py-2 font-semibold text-forest">Add a size</summary>
              <ActionForm action={saveSize} submit="Add size" className="mt-2 grid items-end gap-4 sm:grid-cols-2">
                <input type="hidden" name="product" value={product.id} />
                <Field label="Size name"><TextInput name="label" maxLength={60} required /></Field>
                <Field label="Low-stock warning (optional)"><TextInput type="number" name="limit" min={0} /></Field>
              </ActionForm>
            </details>
          </Card>
        ))}
        <Card>
          <h2 className="mb-4">Add a product</h2>
          <ActionForm action={saveProduct} submit="Add product" className="grid items-end gap-4 sm:grid-cols-2">
            <Field label="Name"><TextInput name="name" maxLength={100} required /></Field>
            <Field label="Two-letter batch prefix"><TextInput name="prefix" pattern="[A-Za-z]{2}" maxLength={2} required /></Field>
          </ActionForm>
        </Card>
      </div>
    </>
  );
}
