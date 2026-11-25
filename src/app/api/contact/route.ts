import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }

  // Honeypot : les bots remplissent ce champ, on simule un succès
  if (typeof body.honeypot === "string" && body.honeypot.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const nom = typeof body.nom === "string" ? body.nom.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const sujet = typeof body.sujet === "string" ? body.sujet.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!nom || !email || !message) {
    return NextResponse.json(
      { error: "Nom, email et message sont requis" },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Email invalide" }, { status: 400 });
  }

  if (message.length > 5000 || nom.length > 200 || sujet.length > 300) {
    return NextResponse.json({ error: "Message trop long" }, { status: 400 });
  }

  try {
    await prisma.contactMessage.create({
      data: { nom, email, sujet: sujet || null, message },
    });
  } catch (err) {
    console.error("[contact] échec persistance", err);
    return NextResponse.json(
      { error: "Service indisponible" },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
