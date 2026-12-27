import { redirect } from "next/navigation";
import { Card } from "@/components/ui";
import { currentAccess } from "@/lib/access";
import { database } from "@/lib/supabase";
import { signOut } from "../login/actions";
import { CodeForm } from "./code-form";
import { SecondStepSetup } from "./setup";

export const metadata = { title: "Second step" };

export default async function SecondStepPage() {
  const access = await currentAccess();
  if (!access) redirect("/login");
  if (!access.needs_second_step) redirect("/");
  const { data } = await (await database()).auth.mfa.listFactors();
  const factor = data?.totp[0];
  return (
    <main className="mx-auto max-w-md px-5 py-12">
      <Card>
        <h1 className="mb-4">One more step</h1>
        {factor ? (
          <>
            <p className="mb-4">Enter the code from your authenticator app.</p>
            <CodeForm factorId={factor.id} />
          </>
        ) : (
          <SecondStepSetup />
        )}
      </Card>
      <form action={signOut} className="mt-5">
        <button className="font-semibold underline underline-offset-4">Sign out</button>
      </form>
    </main>
  );
}
