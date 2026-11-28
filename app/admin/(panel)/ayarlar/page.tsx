import { SettingsForm } from "@/components/admin/settings-form";
import { getSettings } from "@/lib/data";

export default async function AyarlarPage() {
  const settings = await getSettings();
  return (
    <div>
      <h1 className="mb-8 font-serif text-4xl">Ayarlar</h1>
      <SettingsForm settings={settings} />
    </div>
  );
}
