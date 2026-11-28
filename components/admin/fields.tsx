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
}: {
  name: string;
  label: string;
  defaultUrl?: string;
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
      <span className="text-sm text-ink-soft">{label}</span>
      <input type="hidden" name={name} value={url} />
      {url && (
        <img src={url} alt="" className="aspect-[4/3] w-full border border-line object-cover" />
      )}
      <input
        type="file"
        accept="image/*"
        className="text-sm"
        disabled={busy}
        onChange={(event) => onFile(event.target.files?.[0])}
      />
      {url && (
        <button type="button" className="text-left text-sm text-ink-soft" onClick={() => setUrl("")}>
          Görseli kaldır
        </button>
      )}
      {busy && <p className="text-sm text-ink-soft">Yükleniyor…</p>}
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
      <span className="text-sm text-ink-soft">Galeri</span>
      <input type="hidden" name="gallery" value={JSON.stringify(items)} />
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <div key={`${item.url}-${index}`} className="grid gap-2 border border-line p-2">
            <img src={item.url} alt="" className="aspect-[4/3] w-full object-cover" />
            <input
              className="field"
              value={item.alt}
              placeholder="Görsel açıklaması"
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
              className="text-left text-sm text-ink-soft"
              onClick={() => setItems((current) => current.filter((_, imageIndex) => imageIndex !== index))}
            >
              Kaldır
            </button>
          </div>
        ))}
      </div>
      <input
        type="file"
        accept="image/*"
        multiple
        className="text-sm"
        disabled={busy}
        onChange={(event) => onFiles(event.target.files)}
      />
      {busy && <p className="text-sm text-ink-soft">Yükleniyor…</p>}
      {error && <p className="text-sm text-red-800">{error}</p>}
    </div>
  );
}
