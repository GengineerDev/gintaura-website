import { ActionForm } from "@/components/action-form";
import { Card, Empty, Field, StateBadge, TextInput, TextLink, Title, inputStyle } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import { readCode } from "@/lib/codes";
import { database } from "@/lib/supabase";
import { type MovementRow, type PackageRow, formatDay, formatMoment, nextStates, stateNames } from "@/lib/types";
import { moveOnePackage } from "../../actions";

export const metadata = { title: "Package" };

export default async function PackagePage({ params }: PageProps<"/packages/[code]">) {
  const { role } = await requireAccess();
  const code = readCode(decodeURIComponent((await params).code));
  const db = await database();
  const { data: item, error } = code
    ? await db.from("package_details").select().eq("code", code).maybeSingle<PackageRow>()
    : { data: null, error: null };
  if (error) throw new Error("The package could not be loaded.");
  if (!item) {
    return (
      <>
        <Title>Package not found</Title>
        <Empty>
          Check the code and <TextLink href="/scan">try again</TextLink>. If the sticker looks genuine, tell an administrator.
        </Empty>
      </>
    );
  }
  const history = await db
    .from("movement_history").select().eq("code", item.code).order("id", { ascending: false }).overrideTypes<MovementRow[]>();
  if (history.error) throw new Error("The history could not be loaded.");
  const choices = nextStates(role, item.state);

  return (
    <>
      <Title action={<StateBadge state={item.state} />}>{item.code}</Title>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 [&_dt]:font-semibold">
            <dt>Product</dt><dd>{item.product}</dd>
            <dt>Size</dt><dd>{item.size}</dd>
            <dt>Batch</dt><dd><TextLink href={`/batches/${item.batch_id}`}>{item.batch}</TextLink></dd>
            <dt>Made</dt><dd>{formatDay(item.made_on)}</dd>
            <dt>Expires</dt><dd>{item.expires_on ? formatDay(item.expires_on) : "Not recorded"}</dd>
          </dl>
        </Card>
        {choices.length > 0 && (
          <Card>
            <h2 className="mb-4">Change status</h2>
            <ActionForm key={item.state} action={moveOnePackage.bind(null, item.code)} submit="Save">
              <Field label="New status">
                <select name="state" className={inputStyle}>
                  {choices.map((state) => <option key={state} value={state}>{stateNames[state]}</option>)}
                </select>
              </Field>
              <Field label="Reason" hint="Needed for every change except receiving new stock. Do not write customer details.">
                <TextInput name="note" maxLength={300} />
              </Field>
            </ActionForm>
          </Card>
        )}
      </div>
      <h2 className="mt-8 mb-3">History</h2>
      {history.data.length === 0 ? <Empty>No changes yet.</Empty> : (
        <ol className="divide-y divide-forest/15 rounded-xl bg-cream px-5">
          {history.data.map((move) => (
            <li key={move.id} className="py-3">
              <strong>{stateNames[move.from_state]} → {stateNames[move.to_state]}</strong>
              {move.note && <span>: {move.note}</span>}
              <br />
              <span className="text-sm">{formatMoment(move.made_at)} · {move.person ?? "Another staff member"}</span>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
