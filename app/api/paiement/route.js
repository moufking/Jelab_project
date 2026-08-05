export async function POST(request) {
  const body = await request.json();
  const { serviceNum, montant, nom, carte, expiration, cvv } = body;

  // Ici en vrai tu appellerais Stripe/PayPal
  // Pour l'instant : simulation
  const paiementReussi = true;

  if (paiementReussi) {
    return Response.json({ success: true, message: "Paiement accepté" });
  }
  return Response.json({ success: false, message: "Paiement refusé" }, { status: 400 });
}
