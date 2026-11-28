"use client";

import { FormEvent, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/client";

export function LoginForm() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const supabase = createBrowserSupabase();
    if (!supabase) {
      setError("Supabase bağlı değil.");
      setPending(false);
      return;
    }

    const { error: signError } = await supabase.auth.signInWithPassword({
      email: String(form.get("email") || ""),
      password: String(form.get("password") || ""),
    });
    setPending(false);

    if (signError) {
      if (signError.message.toLowerCase().includes("confirm")) {
        setError("E-posta doğrulanmamış. Kullanıcıyı Supabase'de onaylayın.");
        return;
      }
      setError("E-posta veya şifre hatalı.");
      return;
    }

    window.location.href = "/admin";
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="label">
        E-posta
        <input name="email" type="email" autoComplete="username" required className="field" />
      </label>
      <label className="label">
        Şifre
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="field"
        />
      </label>
      {error && <p className="text-sm text-red-800">{error}</p>}
      <button className="btn" disabled={pending}>
        {pending ? "Giriliyor…" : "Giriş"}
      </button>
    </form>
  );
}
