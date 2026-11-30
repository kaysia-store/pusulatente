"use client";

import { useActionState } from "react";
import { deleteReference, saveReference } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { ImageField } from "@/components/admin/fields";
import { Field, fieldClass, FormCard, SaveBar, ToggleRow } from "@/components/admin/ui";
import type { ActionState, ReferenceItem } from "@/lib/types";

const initial: ActionState = { error: "" };

export function ReferenceForm({ reference }: { reference?: ReferenceItem }) {
  const [state, action, pending] = useActionState(saveReference, initial);

  return (
    <div className="grid max-w-3xl gap-4">
      <form id="reference-form" action={action} className="grid gap-4">
        {reference && <input type="hidden" name="id" value={reference.id} />}
        <FormCard title="Logo">
          <ImageField name="logo_url" label="Logo" defaultUrl={reference?.logo_url} />
          <Field label="İsim">
            <input name="name" required defaultValue={reference?.name} className={fieldClass} />
          </Field>
          <Field label="Not">
            <input name="note" defaultValue={reference?.note} className={fieldClass} />
          </Field>
          <p className="text-[13px] leading-5 text-[#3d4b5e]">Not yalnızca panelde kalır.</p>
          <Field label="Sıra">
            <input
              name="sort_order"
              type="number"
              defaultValue={reference?.sort_order ?? 0}
              className={fieldClass}
            />
          </Field>
        </FormCard>
        <ToggleRow name="published" label="Yayında" defaultChecked={reference ? reference.published : true} />
      </form>
      <SaveBar pending={pending} error={state.error} ok={state.ok} form="reference-form" />
      {reference && (
        <div className="flex justify-center">
          <DeleteButton action={deleteReference} id={reference.id} />
        </div>
      )}
    </div>
  );
}
