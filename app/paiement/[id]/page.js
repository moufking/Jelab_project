"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { services } from "@/lib/services";

const PaymentPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, status } = useSession();
  const service = services.find((s) => s.num === id);

  const [form, setForm] = useState({ nom: "", carte: "", expiration: "", cvv: "" });
  const [loading, setLoading] = useState(false);


  if (status === "loading") {
    return <p className="text-white text-center py-20">Chargement...</p>;
  }

  
  if (status === "unauthenticated") {
    return (
      <section className="min-h-[80vh] flex flex-col justify-center items-center text-white gap-4">
        <p className="text-xl">Tu dois être connecté pour effectuer un paiement.</p>
        <div className="flex gap-4">
          <button
            onClick={() => router.push(`/login?callbackUrl=/paiement/${id}`)}
            className="py-3 px-6 rounded bg-accent font-bold"
          >
            Se connecter
          </button>
          <button
            onClick={() => router.push("/inscription")}
            className="py-3 px-6 rounded border border-white/30"
          >
            S'inscrire
          </button>
        </div>
      </section>
    );
  }

  if (!service) {
    return (
      <section className="min-h-[80vh] flex flex-col justify-center items-center gap-4">
        <p className="text-white">Service introuvable.</p>
      </section>
    );
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePayer = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/paiement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceNum: service.num, montant: service.prix, ...form }),
      });
      const data = await res.json();
      if (data.success) {
        router.push("/confirmation");
      } else {
        alert("Le paiement a échoué.");
      }
    } catch (err) {
      alert("Erreur serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
      <div className="container mx-auto max-w-md text-white">
        <h2 className="text-3xl font-bold mb-2">Paiement</h2>
        <p className="text-white/60 mb-8">{service.title} — {service.prix} €</p>
        <form onSubmit={handlePayer} className="flex flex-col gap-4">
          <input name="nom" placeholder="Nom sur la carte" onChange={handleChange} required className="p-3 rounded bg-white/10 outline-none" />
          <input name="carte" placeholder="Numéro de carte" onChange={handleChange} required className="p-3 rounded bg-white/10 outline-none" />
          <div className="flex gap-4">
            <input name="expiration" placeholder="MM/AA" onChange={handleChange} required className="p-3 rounded bg-white/10 outline-none flex-1" />
            <input name="cvv" placeholder="CVV" onChange={handleChange} required className="p-3 rounded bg-white/10 outline-none flex-1" />
          </div>
          <button type="submit" disabled={loading} className="mt-4 py-3 rounded bg-accent font-bold">
            {loading ? "Traitement..." : `Payer ${service.prix} €`}
          </button>
        </form>
      </div>
    </section>
  );
};

export default PaymentPage;