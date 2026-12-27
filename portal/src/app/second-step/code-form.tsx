import { ActionForm } from "@/components/action-form";
import { Field, TextInput } from "@/components/ui";
import { confirmCode } from "./actions";

export function CodeForm({ factorId }: { factorId: string }) {
  return (
    <ActionForm action={confirmCode} submit="Continue">
      <input type="hidden" name="factorId" value={factorId} />
      <Field label="6-digit code">
        <TextInput name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" required />
      </Field>
    </ActionForm>
  );
}
