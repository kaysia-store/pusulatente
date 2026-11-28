import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/shell";
import { SetupGuide } from "@/components/admin/setup-guide";
import { isAllowedEmail } from "@/lib/admin-email";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured()) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-16">
        <SetupGuide />
      </main>
    );
  }

  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;
  if (!user || !isAllowedEmail(user.email)) redirect("/admin/giris");

  return <AdminShell email={user.email ?? ""}>{children}</AdminShell>;
}
