"use client";

import { useActionState } from "react";
import { saveReference } from "@/app/admin/actions";
import { ImageField } from "@/components/admin/fields";
import type { ActionState, ReferenceItem } from "@/lib/types";

const initial: ActionState = { error: "" };

export function ReferenceForm({ reference }: { reference?: ReferenceItem }) {
  const [state, action, pending] = useActionState(saveReference, initial);

  return (
    <form action={action} className="grid max-w-xl gap-4">
      {reference && <input type="hidden" name="id" value={reference.id} />}
      <label className="label">
        İsim
        <input name="name" required defaultValue={reference?.name} className="field" />
      </label>
      <label className="label">
        Not
        <input name="note" defaultValue={reference?.note} className="field" />
      </label>
      <p className="text-sm leading-6 text-ink-soft">
        Not yalnızca panelde kalır. Ana sayfada logo kayar; logosuz kayıt şeride girmez.
      </p>
      <ImageField name="logo_url" label="Logo" defaultUrl={reference?.logo_url} />
      <label className="label">
        Sıra
        <input
          name="sort_order"
          type="number"
          defaultValue={reference?.sort_order ?? 0}
          className="field"
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="published"
          defaultChecked={reference ? reference.published : true}
        />
        Yayında
      </label>
      {state.error && <p className="text-sm text-red-800">{state.error}</p>}
      {state.ok && <p className="text-sm text-brass">{state.ok}</p>}
      <button className="btn w-fit" disabled={pending}>
        {pending ? "Kaydediliyor…" : "Kaydet"}
      </button>
    </form>
  );
}
