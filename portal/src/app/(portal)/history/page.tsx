import { Empty, Table, TextLink, Title } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import { database } from "@/lib/supabase";
import { type MovementRow, formatMoment, stateNames } from "@/lib/types";

export const metadata = { title: "History" };

const PAGE = 50;

export default async function HistoryPage({ searchParams }: PageProps<"/history">) {
  const { role } = await requireAccess();
  const before = Number((await searchParams).before) || null;
  let query = (await database()).from("movement_history").select().order("id", { ascending: false }).limit(PAGE);
  if (before) query = query.lt("id", before);
  const { data, error } = await query.overrideTypes<MovementRow[]>();
  if (error) throw new Error("The history could not be loaded.");
  return (
    <>
      <Title action={role !== "plantation" && <a download href="/export/movements" className="font-semibold underline underline-offset-4">Download CSV</a>}>
        Stock history
      </Title>
      {data.length === 0 ? <Empty>No stock changes yet.</Empty> : (
        <Table head={["When", "Package", "Product", "Change", "Reason", "Who"]}>
          {data.map((move) => (
            <tr key={move.id}>
              <td className="whitespace-nowrap">{formatMoment(move.made_at)}</td>
              <td className="whitespace-nowrap"><TextLink href={`/packages/${move.code}`}>{move.code}</TextLink></td>
              <td className="min-w-44">{move.product}, {move.size}</td>
              <td className="whitespace-nowrap">{stateNames[move.from_state]} → {stateNames[move.to_state]}</td>
              <td className="min-w-40">{move.note}</td>
              <td className="whitespace-nowrap">{move.person ?? "Another staff member"}</td>
            </tr>
          ))}
        </Table>
      )}
      {data.length === PAGE && (
        <p className="mt-5"><TextLink href={`/history?before=${data.at(-1)!.id}`}>Older changes</TextLink></p>
      )}
    </>
  );
}
