import { Title } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import type { PackageState } from "@/lib/types";
import { Scanner } from "./scanner";

export const metadata = { title: "Scan" };

export default async function ScanPage() {
  const { role } = await requireAccess();
  const tasks: PackageState[] =
    role === "management" ? [] : ["available", "on_hold", "damaged", ...(role === "administrator" ? (["released"] as const) : [])];
  return (
    <>
      <Title>Scan packages</Title>
      <Scanner tasks={tasks} />
    </>
  );
}
