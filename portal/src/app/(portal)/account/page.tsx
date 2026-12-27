import { ActionForm } from "@/components/action-form";
import { Card, Field, TextInput, Title } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import { roleNames } from "@/lib/types";
import { changePassword } from "../actions";

export const metadata = { title: "My account" };

export default async function AccountPage() {
  const { full_name, email, role } = await requireAccess();
  return (
    <>
      <Title>My account</Title>
      <p className="mb-6">{full_name} · {email} · {roleNames[role]}</p>
      <Card className="max-w-md">
        <h2 className="mb-4">Change password</h2>
        <ActionForm action={changePassword} submit="Change password">
          <Field label="New password" hint="At least 12 characters."><TextInput type="password" name="password" minLength={12} autoComplete="new-password" required /></Field>
          <Field label="New password again"><TextInput type="password" name="again" minLength={12} autoComplete="new-password" required /></Field>
        </ActionForm>
      </Card>
    </>
  );
}
