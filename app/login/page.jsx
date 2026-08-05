"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await signIn("credentials", {
      redirect: false,
      email: form.email,
      password: form.password,
    });

    if (res.error) {
      setError("Email ou mot de passe incorrect");
    } else {
      router.push(callbackUrl);
    }
  };

  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-white">
      <div className="w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6">Connexion</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="p-3 rounded bg-white/10 outline-none" required />
          <input type="password" placeholder="Mot de passe" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="p-3 rounded bg-white/10 outline-none" required />
          <button type="submit" className="py-3 rounded bg-accent font-bold">Se connecter</button>
        </form>
        <p className="mt-4 text-white/60">
          Pas de compte ? <a href="/inscription" className="text-accent underline">S'inscrire</a>
        </p>
      </div>
    </section>
  );
}