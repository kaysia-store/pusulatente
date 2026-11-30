import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/admin/icon";

export const fieldClass =
  "min-h-12 w-full rounded-xl border border-[#e5dfd4] bg-[#ebe4d8] px-3 py-2 text-[15px] text-[#142033] outline-none focus:border-[#8a5a32]";

export function FormCard({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-[#e5dfd4] bg-[#faf7f2] p-4">
      {title && <h2 className="font-title text-base font-semibold">{title}</h2>}
      {children}
    </section>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="grid gap-1.5 text-[13px] text-[#3d4b5e]">
      {label}
      {children}
    </label>
  );
}

export function AdminBack({ href, title }: { href: string; title: string }) {
  return (
    <div className="flex items-center gap-1">
      <Link
        href={href}
        aria-label="Geri"
        className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#ebe4d8]"
      >
        <Icon name="chevron_left" />
      </Link>
      <h1 className="font-title text-xl font-semibold">{title}</h1>
    </div>
  );
}

export function AdminFab({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="fixed right-4 bottom-[5.25rem] z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#8a5a32] px-4 font-title text-[15px] font-semibold text-[#faf7f2] shadow-md lg:bottom-6"
    >
      <Icon name="add" className="text-[20px]" />
      {label}
    </Link>
  );
}

export function StatusPill({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 rounded-full bg-[#f5ebe0] px-2 py-1 font-title text-[11px] font-semibold text-[#673d17]">
      {children}
    </span>
  );
}

export function ToggleRow({
  name,
  label,
  defaultChecked,
}: {
  name: string;
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-[#e5dfd4] bg-[#faf7f2] px-4">
      <span className="font-title text-base font-semibold">{label}</span>
      <span className="relative inline-flex">
        <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
        <span className="relative block h-7 w-12 rounded-full border border-[#d6cec1] bg-[#ebe4d8] peer-checked:border-[#8a5a32] peer-checked:bg-[#8a5a32] after:absolute after:top-[3px] after:left-[3px] after:h-[22px] after:w-[22px] after:rounded-full after:bg-[#faf7f2] after:transition-transform peer-checked:after:translate-x-5" />
      </span>
    </label>
  );
}

export function SaveBar({
  pending,
  error,
  ok,
  form,
}: {
  pending: boolean;
  error?: string;
  ok?: string;
  form?: string;
}) {
  return (
    <div className="sticky bottom-[4.5rem] z-30 -mx-4 border-t border-[#e5dfd4] bg-[#f3eee6] px-4 py-3 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0">
      {error && <p className="mb-2 text-sm text-red-800">{error}</p>}
      {ok && <p className="mb-2 text-sm text-[#8a5a32]">{ok}</p>}
      <button
        form={form}
        className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#142033] font-title text-[15px] font-semibold text-[#faf7f2] disabled:opacity-60"
        disabled={pending}
      >
        {pending ? "Kaydediliyor…" : "Kaydet"}
      </button>
    </div>
  );
}
