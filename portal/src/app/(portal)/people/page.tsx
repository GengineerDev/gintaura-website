import { ActionForm } from "@/components/action-form";
import { Card, Field, TextInput, Title, inputStyle } from "@/components/ui";
import { requireAccess } from "@/lib/access";
import { database } from "@/lib/supabase";
import { type Role, roleNames } from "@/lib/types";
import { savePerson } from "../actions";

export const metadata = { title: "People" };

type Person = { id: string; user_id: string | null; email: string; full_name: string; role: Role; active: boolean };

function PersonFields({ person }: { person?: Person }) {
  return (
    <>
      <Field label="Name"><TextInput name="name" defaultValue={person?.full_name} maxLength={100} required /></Field>
      <Field label="Role">
        <select name="role" defaultValue={person?.role ?? "plantation"} className={inputStyle}>
          {Object.entries(roleNames).map(([role, name]) => <option key={role} value={role}>{name}</option>)}
        </select>
      </Field>
      <label className="flex min-h-12 items-center gap-3">
        <input type="checkbox" name="active" defaultChecked={person?.active ?? true} className="size-5 accent-forest" />
        Can use the portal
      </label>
    </>
  );
}

export default async function PeoplePage() {
  await requireAccess("administrator");
  const { data, error } = await (await database()).from("people").select().order("full_name").overrideTypes<Person[]>();
  if (error) throw new Error("People could not be loaded.");
  return (
    <>
      <Title>People</Title>
      <Card className="mb-6">
        <h2 className="mb-2">Add a person</h2>
        <p className="mb-4">Add them here first. Then create their login in Supabase with the same email address.</p>
        <ActionForm action={savePerson} submit="Add person" className="grid items-end gap-4 sm:grid-cols-2">
          <Field label="Email"><TextInput type="email" name="email" required /></Field>
          <PersonFields />
        </ActionForm>
      </Card>
      <div className="space-y-4">
        {data.map((person) => (
          <Card key={person.id}>
            <p className="mb-3">
              <strong>{person.email}</strong>
              <br />
              <span className="text-sm">
                {!person.active ? "Switched off" : person.user_id ? "Login ready" : "Waiting for a login"}
              </span>
            </p>
            <ActionForm action={savePerson} submit="Save" quiet className="grid items-end gap-4 sm:grid-cols-2">
              <input type="hidden" name="id" value={person.id} />
              <PersonFields person={person} />
            </ActionForm>
          </Card>
        ))}
      </div>
    </>
  );
}
