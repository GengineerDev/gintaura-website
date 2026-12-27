import Image from "next/image";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/action-form";
import { Card, Field, TextInput } from "@/components/ui";
import { currentAccess } from "@/lib/access";
import { database } from "@/lib/supabase";
import { signIn, signOut } from "./actions";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await currentAccess()) redirect("/");
  const { data } = await (await database()).auth.getClaims();
  return (
    <main className="mx-auto max-w-md px-5 py-12">
      <Image src="/logo.png" width={1024} height={197} alt="GINTAURA" priority className="mb-8 h-auto w-56" />
      <Card>
        {data?.claims ? (
          <form action={signOut} className="space-y-4">
            <h1>No access</h1>
            <p>This login is not on the portal’s people list, or it has been switched off. Ask an administrator.</p>
            <button className="font-semibold underline underline-offset-4">Sign out</button>
          </form>
        ) : (
          <>
            <h1 className="mb-5">Sign in to the portal</h1>
            <ActionForm action={signIn} submit="Sign in">
              <Field label="Email">
                <TextInput name="email" type="email" autoComplete="username" required />
              </Field>
              <Field label="Password">
                <TextInput name="password" type="password" autoComplete="current-password" required />
              </Field>
            </ActionForm>
          </>
        )}
      </Card>
      <p className="mt-5 text-sm">For invited GINTAURA and plantation staff only.</p>
    </main>
  );
}
