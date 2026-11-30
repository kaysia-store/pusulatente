import { SettingsForm } from "@/components/admin/settings-form";
import { AdminBack } from "@/components/admin/ui";
import { getSettings } from "@/lib/data";

export default async function AyarlarPage() {
  const settings = await getSettings();
  return (
    <div className="grid gap-4">
      <AdminBack href="/admin" title="Ayarlar" />
      <SettingsForm settings={settings} />
    </div>
  );
}
