"use client";

import { useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/client";

async function uploadImage(file: File) {
  if (!file.type.startsWith("image/")) {
    throw new Error("Yalnızca görsel yüklenebilir.");
  }
  if (file.size > 8 * 1024 * 1024) {
    throw new Error("Görsel 8 MB'dan küçük olmalı.");
  }

  const supabase = createBrowserSupabase();
  if (!supabase) throw new Error("Supabase bağlı değil.");

  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, {
    cacheControl: "3600",
    upsert: false,
    contentType: file.type,
  });
  if (error) throw new Error(error.message);
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

export function ImageField({
  name,
  label,
  defaultUrl = "",
  wide = false,
}: {
  name: string;
  label: string;
  defaultUrl?: string;
  wide?: boolean;
}) {
  const [url, setUrl] = useState(defaultUrl);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      setUrl(await uploadImage(file));
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Yüklenemedi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-2">
      <span className="text-[13px] text-[#3d4b5e]">{label}</span>
      <input type="hidden" name={name} value={url} />
      {url ? (
        <img
          src={url}
          alt=""
          className={`w-full rounded-xl bg-[#ebe4d8] object-cover ${wide ? "aspect-video" : "aspect-[4/3] max-h-40 object-contain"}`}
        />
      ) : (
        <div className={`grid place-items-center rounded-xl bg-[#ebe4d8] text-[13px] text-[#3d4b5e] ${wide ? "aspect-video" : "h-28"}`}>
          Fotoğraf eklenecek
        </div>
      )}
      <label className="flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-[#ebe4d8] text-sm font-medium">
        {busy ? "Yükleniyor…" : "Fotoğrafı değiştir"}
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          disabled={busy}
          onChange={(event) => onFile(event.target.files?.[0])}
        />
      </label>
      {url && (
        <button type="button" className="text-left text-sm text-[#3d4b5e]" onClick={() => setUrl("")}>
          Görseli kaldır
        </button>
      )}
      {error && <p className="text-sm text-red-800">{error}</p>}
    </div>
  );
}

export function GalleryField({ initial }: { initial: { url: string; alt: string }[] }) {
  const [items, setItems] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    try {
      const uploaded: { url: string; alt: string }[] = [];
      for (const file of Array.from(files)) {
        uploaded.push({ url: await uploadImage(file), alt: "" });
      }
      setItems((current) => [...current, ...uploaded].slice(0, 24));
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Yüklenemedi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-3">
      <input type="hidden" name="gallery" value={JSON.stringify(items)} />
      <div className="flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {items.map((item, index) => (
          <div key={`${item.url}-${index}`} className="w-28 shrink-0 lg:w-auto">
            <img src={item.url} alt="" className="aspect-square w-full rounded-xl object-cover" />
            <input
              className="mt-2 w-full rounded-lg border border-[#e5dfd4] bg-[#ebe4d8] px-2 py-1 text-xs"
              value={item.alt}
              placeholder="Açıklama"
              onChange={(event) => {
                const alt = event.target.value;
                setItems((current) =>
                  current.map((image, imageIndex) =>
                    imageIndex === index ? { ...image, alt } : image,
                  ),
                );
              }}
            />
            <button
              type="button"
              className="mt-1 text-xs text-[#3d4b5e]"
              onClick={() => setItems((current) => current.filter((_, imageIndex) => imageIndex !== index))}
            >
              Kaldır
            </button>
          </div>
        ))}
        <label className="grid h-28 w-28 shrink-0 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-[#d6cec1] bg-[#ebe4d8] text-sm text-[#3d4b5e] lg:h-auto lg:w-auto lg:aspect-square">
          {busy ? "…" : "Ekle"}
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            disabled={busy}
            onChange={(event) => onFiles(event.target.files)}
          />
        </label>
      </div>
      {error && <p className="text-sm text-red-800">{error}</p>}
    </div>
  );
}
