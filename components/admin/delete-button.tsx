"use client";

export function DeleteButton({
  action,
  id,
}: {
  action: (formData: FormData) => void | Promise<void>;
  id: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm("Bu kayıt silinsin mi?")) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="min-h-10 px-3 text-sm text-[#3d4b5e]">
        Sil
      </button>
    </form>
  );
}
