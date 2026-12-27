import { notFound } from "next/navigation";
import { create } from "qrcode";
import { Card, Title } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import { database } from "@/lib/supabase";
import type { PackageRow } from "@/lib/types";
import { PrintButton } from "./print-button";

export const metadata = { title: "Stickers" };

/** One path per code keeps a sheet of 500 stickers quick to load. */
function QrCode({ text }: { text: string }) {
  const { modules } = create(text, { errorCorrectionLevel: "M" });
  let path = "";
  for (let y = 0; y < modules.size; y++) {
    for (let x = 0; x < modules.size; x++) if (modules.get(y, x)) path += `M${x} ${y}h1v1h-1z`;
  }
  return (
    <svg viewBox={`-2 -2 ${modules.size + 4} ${modules.size + 4}`} shapeRendering="crispEdges" className="size-[24mm] shrink-0" aria-hidden="true">
      <path d={path} fill="#000" />
    </svg>
  );
}

export default async function SheetPage({ params }: PageProps<"/sheets/[id]">) {
  await requireAccess();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const { data, error } = await (await database())
    .from("package_details").select().eq("sheet_id", id).neq("state", "void").order("id").overrideTypes<PackageRow[]>();
  if (error) throw new Error("The stickers could not be loaded.");
  if (data.length === 0) notFound();
  const address = process.env.STICKER_URL?.replace(/\/+$/, "");
  return (
    <>
      <div className="print:hidden">
        <Title action={<PrintButton />}>{data.length} stickers for {data[0].batch}</Title>
        {!address && (
          <Card className="mb-5 border-l-4 border-gold">
            <strong>These are test stickers.</strong> Do not put them on packages for sale. The web address inside the QR
            code must be decided first.
          </Card>
        )}
        <p className="mb-5">
          Print on A4 at 100% size. These stickers identify the package. They do not replace the product label.
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-[2mm] sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3">
        {data.map((item) => (
          <li key={item.code} className="flex h-[30mm] items-center gap-[1.5mm] overflow-hidden border border-black/30 bg-white p-[1.5mm] text-[7.5pt] leading-[1.25] text-black break-inside-avoid">
            <QrCode text={address ? `${address}/${item.code}` : item.code} />
            <div className="min-w-0">
              <p className="font-bold">GINTAURA{!address && " · TEST"}</p>
              <p>{item.product}</p>
              <p>{item.size}</p>
              <p>Batch {item.batch}</p>
              {item.expires_on && <p>Exp {item.expires_on}</p>}
              <p className="text-[8pt] font-bold whitespace-nowrap">{item.code}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
