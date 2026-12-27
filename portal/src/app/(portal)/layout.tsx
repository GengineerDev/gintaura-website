import Image from "next/image";
import Link from "next/link";
import { requireAccess } from "@/lib/access";
import { roleNames, type Role } from "@/lib/types";
import { signOut } from "../login/actions";

const links: { href: string; label: string; roles?: Role[] }[] = [
  { href: "/", label: "Stock" },
  { href: "/scan", label: "Scan" },
  { href: "/batches", label: "Batches" },
  { href: "/history", label: "History" },
  { href: "/products", label: "Products", roles: ["administrator"] },
  { href: "/people", label: "People", roles: ["administrator"] },
  { href: "/account", label: "My account" },
];

export default async function PortalLayout({ children }: LayoutProps<"/">) {
  const access = await requireAccess();
  return (
    <>
      <header className="border-b border-forest/15 bg-cream print:hidden">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
          <Link href="/">
            <Image src="/logo.png" width={1024} height={197} alt="GINTAURA portal" priority className="h-auto w-40" />
          </Link>
          <form action={signOut} className="text-sm">
            {access.full_name} · {roleNames[access.role]}{" "}
            <button className="ml-2 min-h-10 font-semibold underline underline-offset-4">Sign out</button>
          </form>
        </div>
        <nav aria-label="Main" className="mx-auto max-w-5xl overflow-x-auto px-2">
          <ul className="flex">
            {links
              .filter(({ roles }) => !roles || roles.includes(access.role))
              .map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="block px-3 py-3 font-semibold whitespace-nowrap text-forest underline-offset-8 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-7 print:max-w-none print:p-0">{children}</main>
    </>
  );
}
