"use client";

import { useActionState } from "react";
import { saveSettings } from "@/app/admin/actions";
import { ImageField } from "@/components/admin/fields";
import type { ActionState, SiteSettings } from "@/lib/types";

const initial: ActionState = { error: "" };

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState(saveSettings, initial);

  return (
    <form action={action} className="grid gap-8">
      <section className="grid gap-4">
        <h2 className="font-serif text-2xl">Firma</h2>
        <label className="label">
          Firma adı
          <input name="company_name" defaultValue={settings.company_name} className="field" />
        </label>
        <label className="label">
          Kısa tanım
          <input name="tagline" defaultValue={settings.tagline} className="field" />
        </label>
        <ImageField name="logo_url" label="Logo" defaultUrl={settings.logo_url} />
      </section>

      <section className="grid gap-4">
        <h2 className="font-serif text-2xl">İletişim</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="label">
            Telefon
            <input name="phone" defaultValue={settings.phone} className="field" />
          </label>
          <label className="label">
            WhatsApp
            <input name="whatsapp" defaultValue={settings.whatsapp} placeholder="05xx" className="field" />
          </label>
        </div>
        <label className="label">
          E-posta
          <input name="email" type="email" defaultValue={settings.email} className="field" />
        </label>
        <label className="label">
          Adres
          <textarea name="address" rows={2} defaultValue={settings.address} className="field" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="label">
            İl / ilçe
            <input name="city" defaultValue={settings.city} className="field" />
          </label>
          <label className="label">
            Çalışma saatleri
            <textarea name="hours" rows={3} defaultValue={settings.hours} className="field" />
          </label>
        </div>
        <label className="label">
          Harita bağlantısı
          <input name="maps_url" defaultValue={settings.maps_url} className="field" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="label">
            Instagram
            <input name="instagram" defaultValue={settings.instagram} className="field" />
          </label>
          <label className="label">
            Facebook
            <input name="facebook" defaultValue={settings.facebook} className="field" />
          </label>
        </div>
      </section>

      <section className="grid gap-4">
        <h2 className="font-serif text-2xl">Ana sayfa</h2>
        <label className="label">
          Başlık
          <input name="hero_title" defaultValue={settings.hero_title} className="field" />
        </label>
        <label className="label">
          Metin
          <textarea name="hero_text" rows={4} defaultValue={settings.hero_text} className="field" />
        </label>
        <ImageField name="hero_image_url" label="Ana görsel" defaultUrl={settings.hero_image_url} />
      </section>

      <section className="grid gap-4">
        <h2 className="font-serif text-2xl">Hakkımızda</h2>
        <label className="label">
          Metin
          <textarea name="about" rows={10} defaultValue={settings.about} className="field" />
        </label>
        <p className="text-sm text-ink-soft">
          Paragraflar arasına boş satır bırakın. Alt başlık için ## kullanın.
        </p>
      </section>

      <section className="grid gap-4">
        <h2 className="font-serif text-2xl">SEO</h2>
        <label className="label">
          Site başlığı
          <input name="seo_title" defaultValue={settings.seo_title} className="field" />
        </label>
        <label className="label">
          Site açıklaması
          <textarea
            name="seo_description"
            rows={3}
            defaultValue={settings.seo_description}
            className="field"
          />
        </label>
      </section>

      {state.error && <p className="text-sm text-red-800">{state.error}</p>}
      {state.ok && <p className="text-sm text-brass">{state.ok}</p>}
      <button className="btn sticky bottom-4 w-fit" disabled={pending}>
        {pending ? "Kaydediliyor…" : "Kaydet"}
      </button>
    </form>
  );
}
