"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/admin/icon";
import { StatusPill } from "@/components/admin/ui";

export function ServiceCards({
  items,
}: {
  items: { id: string; title: string; slug: string; cover_url: string; published: boolean }[];
}) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLocaleLowerCase("tr");
  const shown = items.filter((item) => item.title.toLocaleLowerCase("tr").includes(needle));

  return (
    <div className="grid gap-4">
      <label className="flex min-h-12 items-center gap-2 rounded-2xl border border-[#e5dfd4] bg-[#faf7f2] px-4 focus-within:border-[#8a5a32]">
        <Icon name="search" className="text-[20px] text-[#3d4b5e]" />
        <input
          type="search"
          value={query}
          placeholder="Tente ara"
          onChange={(event) => setQuery(event.target.value)}
          className="w-full bg-transparent text-[15px] outline-none placeholder:text-[#3d4b5e]"
        />
      </label>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((item) => (
          <li key={item.id}>
            <Link
              href={`/admin/hizmetler/${item.id}`}
              className="flex min-h-[72px] items-center gap-3 rounded-2xl border border-[#e5dfd4] bg-[#faf7f2] p-3 hover:bg-[#ebe4d8]"
            >
              {item.cover_url ? (
                <img src={item.cover_url} alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover" />
              ) : (
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#ebe4d8] font-title text-sm">
                  {item.title.slice(0, 1)}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block font-title text-base font-semibold leading-snug">{item.title}</span>
                <span className="font-path block truncate text-xs text-[#3d4b5e]">/hizmetler/{item.slug}</span>
              </span>
              <StatusPill>{item.published ? "Yayında" : "Taslak"}</StatusPill>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="text-sm text-[#3d4b5e]">Bu aramada hizmet yok.</p>}
    </div>
  );
}
