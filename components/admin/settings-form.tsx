"use client";

import { useActionState } from "react";
import { saveSettings } from "@/app/admin/actions";
import { ImageField } from "@/components/admin/fields";
import { Field, fieldClass, FormCard, SaveBar } from "@/components/admin/ui";
import type { ActionState, SiteSettings } from "@/lib/types";

const initial: ActionState = { error: "" };

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState(saveSettings, initial);

  return (
    <div className="grid gap-4">
      <form id="settings-form" action={action} className="grid gap-4 lg:grid-cols-2">
        <FormCard title="Firma">
          <Field label="Firma adı">
            <input name="company_name" defaultValue={settings.company_name} className={fieldClass} />
          </Field>
          <Field label="Kısa tanım">
            <input name="tagline" defaultValue={settings.tagline} className={fieldClass} />
          </Field>
          <ImageField name="logo_url" label="Logo" defaultUrl={settings.logo_url} />
        </FormCard>

        <FormCard title="İletişim">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Telefon">
              <input name="phone" defaultValue={settings.phone} className={fieldClass} />
            </Field>
            <Field label="WhatsApp">
              <input name="whatsapp" defaultValue={settings.whatsapp} placeholder="05xx" className={fieldClass} />
            </Field>
          </div>
          <Field label="E-posta">
            <input name="email" type="email" defaultValue={settings.email} className={fieldClass} />
          </Field>
          <Field label="Adres">
            <textarea name="address" rows={2} defaultValue={settings.address} className={fieldClass} />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="İl / ilçe">
              <input name="city" defaultValue={settings.city} className={fieldClass} />
            </Field>
            <Field label="Çalışma saatleri">
              <textarea name="hours" rows={3} defaultValue={settings.hours} className={fieldClass} />
            </Field>
          </div>
          <Field label="Harita bağlantısı">
            <input name="maps_url" defaultValue={settings.maps_url} className={fieldClass} />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Instagram">
              <input name="instagram" defaultValue={settings.instagram} className={fieldClass} />
            </Field>
            <Field label="Facebook">
              <input name="facebook" defaultValue={settings.facebook} className={fieldClass} />
            </Field>
          </div>
        </FormCard>

        <FormCard title="Ana sayfa">
          <Field label="Başlık">
            <input name="hero_title" defaultValue={settings.hero_title} className={fieldClass} />
          </Field>
          <Field label="Metin">
            <textarea name="hero_text" rows={4} defaultValue={settings.hero_text} className={fieldClass} />
          </Field>
          <ImageField name="hero_image_url" label="Ana görsel" defaultUrl={settings.hero_image_url} wide />
        </FormCard>

        <div className="grid content-start gap-4">
          <FormCard title="Hakkımızda">
            <div id="hakkimizda">
              <Field label="Metin">
                <textarea name="about" rows={8} defaultValue={settings.about} className={fieldClass} />
              </Field>
            </div>
            <p className="text-[13px] leading-5 text-[#3d4b5e]">
              Boş satır yeni paragraf açar. ## alt başlık olur.
            </p>
          </FormCard>
          <FormCard title="Google’da görünen">
            <Field label="Site başlığı">
              <input name="seo_title" defaultValue={settings.seo_title} className={fieldClass} />
            </Field>
            <Field label="Site açıklaması">
              <textarea name="seo_description" rows={3} defaultValue={settings.seo_description} className={fieldClass} />
            </Field>
          </FormCard>
        </div>
      </form>
      <SaveBar pending={pending} error={state.error} ok={state.ok} form="settings-form" />
    </div>
  );
}
