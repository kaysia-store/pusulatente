export function SetupGuide() {
  return (
    <div className="grid gap-5">
      <p className="text-xs tracking-[0.22em] text-brass uppercase">Pusula Tente</p>
      <h1 className="font-serif text-4xl">Supabase bağlantısı</h1>
      <p className="max-w-xl leading-7 text-ink-soft">
        Site yerelde hazır içerikle açılır. Kayıt, giriş ve görsel yükleme Supabase bağlandıktan
        sonra çalışır.
      </p>
      <ol className="grid list-decimal gap-3 pl-5 leading-7 text-ink-soft">
        <li>supabase.com üzerinde yeni bir proje açın.</li>
        <li>
          SQL Editor&apos;de sırayla <code>001_init.sql</code>, <code>002_seed.sql</code> ve{" "}
          <code>003_contact.sql</code> dosyalarını çalıştırın.
        </li>
        <li>Project Settings → API içinden proje adresini ve anon anahtarını alın.</li>
        <li>
          Proje kökünde <code>.env.local</code> oluşturup <code>.env.example</code> değerlerini
          doldurun. <code>ADMIN_EMAIL</code> tek yöneticiyi sabitler.
        </li>
        <li>
          Authentication → Users üzerinden yöneticiyi elle ekleyin ve otomatik onaylayın. Yeni
          kaydı kapalı tutun; aksi halde panel herkese açılır.
        </li>
        <li>
          Geliştirme sunucusunu yeniden başlatıp <code>/admin/giris</code> adresinden girin.
        </li>
      </ol>
    </div>
  );
}
