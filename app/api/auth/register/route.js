import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request) {
  const { nom, email, password } = await request.json();

  const existant = await prisma.user.findUnique({ where: { email } });
  if (existant) {
    return Response.json({ success: false, message: "Email déjà utilisé" }, { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: { nom, email, password: hashed },
  });

  return Response.json({ success: true, message: "Compte créé" });
}