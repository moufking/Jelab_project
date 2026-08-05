"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InscriptionPage() {
  const router = useRouter();
  const [form, setForm] = useState({ nom: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();

    if (data.success) {
      router.push("/login");
    } else {
      setError(data.message);
    }
  };

  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-white">
      <div className="w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6">Inscription</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input placeholder="Nom" value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
            className="p-3 rounded bg-white/10 outline-none" required />
          <input type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="p-3 rounded bg-white/10 outline-none" required />
          <input type="password" placeholder="Mot de passe" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="p-3 rounded bg-white/10 outline-none" required />
          <button type="submit" className="py-3 rounded bg-accent font-bold">S'inscrire</button>
        </form>
      </div>
    </section>
  );
}