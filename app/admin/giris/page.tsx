import { signOut } from "@/app/admin/actions";
import { LoginForm } from "@/components/admin/login-form";
import { SetupGuide } from "@/components/admin/setup-guide";
import { isAllowedEmail } from "@/lib/admin-email";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default async function GirisPage({
  searchParams,
}: {
  searchParams: Promise<{ hata?: string }>;
}) {
  if (!isSupabaseConfigured()) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-16">
        <SetupGuide />
      </main>
    );
  }

  const { hata } = await searchParams;
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;
  const wrong = Boolean(user && !isAllowedEmail(user.email));

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-16">
      <p className="text-xs tracking-[0.22em] text-brass uppercase">Pusula Tente</p>
      <h1 className="mt-3 font-serif text-4xl">Yönetim girişi</h1>
      {(hata === "yetki" || wrong) && (
        <p className="mt-4 text-sm text-red-800">Bu hesap yönetici olarak tanımlı değil.</p>
      )}
      {wrong ? (
        <form action={signOut} className="mt-6">
          <button className="btn">Çıkış</button>
        </form>
      ) : (
        <div className="mt-8">
          <LoginForm />
        </div>
      )}
    </main>
  );
}
