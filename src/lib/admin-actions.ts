"use server";

import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { deleteUpload, saveUpload } from "@/lib/storage";
import {
  createSession,
  destroySession,
  getSessionUserId,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";

// ---------- Auth ----------

export type LoginState = { error?: string };

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { error: "Identifiants incorrects." };
  }
  await createSession(user.id);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

async function requireAdmin() {
  const uid = await getSessionUserId();
  if (!uid) redirect("/admin/login");
  return uid;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function str(fd: FormData, key: string): string {
  return String(fd.get(key) ?? "").trim();
}

function optStr(fd: FormData, key: string): string | null {
  const v = str(fd, key);
  return v === "" ? null : v;
}

// ---------- Articles ----------

export async function saveArticle(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const titre = str(formData, "titre");
  const contenu = str(formData, "contenu");
  const publieLe = str(formData, "publieLe") || new Date().toISOString().slice(0, 10);
  if (!titre || !contenu) return;

  const previous = id
    ? await prisma.article.findUnique({ where: { id }, select: { imageUrl: true } })
    : null;
  const imageUrl =
    (await saveUpload(formData.get("image") as File, "articles")) ??
    optStr(formData, "imageExistante");
  if (imageUrl && imageUrl !== previous?.imageUrl) {
    await deleteUpload(previous?.imageUrl);
  }
  let slug = slugify(str(formData, "slug") || titre);
  if (!slug) slug = `article-${Date.now()}`;

  const data = {
    titre,
    slug,
    type: str(formData, "type") || "article",
    resume: optStr(formData, "resume"),
    contenu,
    imageUrl,
    urlExterne: optStr(formData, "urlExterne"),
    source: optStr(formData, "source"),
    publieLe: new Date(publieLe),
    statut: str(formData, "statut") || "brouillon",
  };

  if (id) {
    await prisma.article.update({ where: { id }, data });
  } else {
    try {
      await prisma.article.create({ data });
    } catch {
      // slug déjà pris : suffixer
      await prisma.article.create({
        data: { ...data, slug: `${slug}-${randomBytes(3).toString("hex")}` },
      });
    }
  }
  revalidatePath("/actualites");
  revalidatePath(`/actualites/${slug}`);
  revalidatePath("/");
  redirect("/admin/articles");
}

export async function deleteArticle(id: string) {
  await requireAdmin();
  const article = await prisma.article.findUnique({
    where: { id },
    select: { slug: true, imageUrl: true },
  });
  await prisma.article.delete({ where: { id } });
  if (article) {
    await deleteUpload(article.imageUrl);
    revalidatePath(`/actualites/${article.slug}`);
  }
  revalidatePath("/actualites");
  revalidatePath("/");
}

// ---------- Publications ----------

export async function savePublication(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const titre = str(formData, "titre");
  const previous = id
    ? await prisma.publication.findUnique({
        where: { id },
        select: { fichierUrl: true, couvertureUrl: true },
      })
    : null;
  const fichier = await saveUpload(formData.get("fichier") as File, "publications");
  const fichierUrl = fichier ?? (optStr(formData, "fichierExistant") || null);
  if (!titre) return;

  const annee = str(formData, "annee");
  const newCouverture = await saveUpload(
    formData.get("couverture") as File,
    "publications",
  );
  const couvertureUrl = newCouverture ?? optStr(formData, "couvertureExistante");
  const data = {
    titre,
    description: optStr(formData, "description"),
    type: str(formData, "type") || "revue",
    fichierUrl,
    couvertureUrl,
    annee: annee ? parseInt(annee, 10) : null,
    statut: str(formData, "statut") || "publie",
  };

  if (id) await prisma.publication.update({ where: { id }, data });
  else await prisma.publication.create({ data });

  // Nettoyer les fichiers remplacés (best-effort)
  if (fichier && fichier !== previous?.fichierUrl)
    await deleteUpload(previous?.fichierUrl);
  if (newCouverture && newCouverture !== previous?.couvertureUrl)
    await deleteUpload(previous?.couvertureUrl);

  revalidatePath("/publications");
  revalidatePath("/");
  redirect("/admin/publications");
}

export async function deletePublication(id: string) {
  await requireAdmin();
  const publication = await prisma.publication.findUnique({
    where: { id },
    select: { fichierUrl: true, couvertureUrl: true },
  });
  await prisma.publication.delete({ where: { id } });
  await deleteUpload(publication?.fichierUrl);
  await deleteUpload(publication?.couvertureUrl);
  revalidatePath("/publications");
  revalidatePath("/");
}

// ---------- Centres ----------

export async function saveCentre(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const nom = str(formData, "nom");
  if (!nom) return;

  const data = {
    nom,
    sigle: optStr(formData, "sigle"),
    domaine: optStr(formData, "domaine"),
    ville: optStr(formData, "ville"),
    discipline: optStr(formData, "discipline"),
    description: optStr(formData, "description"),
    email: optStr(formData, "email"),
    telephone: optStr(formData, "telephone"),
    siteWeb: optStr(formData, "siteWeb"),
    ordre: parseInt(str(formData, "ordre") || "0", 10) || 0,
  };
  if (id) await prisma.centre.update({ where: { id }, data });
  else await prisma.centre.create({ data });
  revalidatePath("/centres");
  revalidatePath("/");
  redirect("/admin/centres");
}

export async function deleteCentre(id: string) {
  await requireAdmin();
  await prisma.centre.delete({ where: { id } });
  revalidatePath("/centres");
  revalidatePath("/");
}

// ---------- Chercheurs (annuaire) ----------

export async function saveChercheur(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const nom = str(formData, "nom");
  const institution = str(formData, "institution");
  const domaine = str(formData, "domaine");
  if (!nom || !institution || !domaine) return;

  const data = {
    nom,
    institution,
    domaine,
    email: optStr(formData, "email"),
    telephone: optStr(formData, "telephone"),
    ordre: parseInt(str(formData, "ordre") || "0", 10) || 0,
  };
  if (id) await prisma.chercheur.update({ where: { id }, data });
  else await prisma.chercheur.create({ data });
  revalidatePath("/publications");
  redirect("/admin/chercheurs");
}

export async function deleteChercheur(id: string) {
  await requireAdmin();
  await prisma.chercheur.delete({ where: { id } });
  revalidatePath("/publications");
}

// ---------- Membres du Conseil ----------

export async function saveMembre(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const nom = str(formData, "nom");
  const role = str(formData, "role");
  if (!nom || !role) return;

  const previous = id
    ? await prisma.membreConseil.findUnique({
        where: { id },
        select: { portraitUrl: true },
      })
    : null;
  const portraitUrl =
    (await saveUpload(formData.get("portrait") as File, "membres")) ??
    optStr(formData, "portraitExistante");
  if (portraitUrl && portraitUrl !== previous?.portraitUrl) {
    await deleteUpload(previous?.portraitUrl);
  }
  const data = {
    nom,
    role,
    organe: str(formData, "organe") || "presidium",
    portraitUrl,
    bio: optStr(formData, "bio"),
    rechercheUrl: optStr(formData, "rechercheUrl"),
    ordre: parseInt(str(formData, "ordre") || "0", 10) || 0,
  };
  if (id) await prisma.membreConseil.update({ where: { id }, data });
  else await prisma.membreConseil.create({ data });
  revalidatePath("/conseil");
  revalidatePath("/");
  redirect("/admin/membres");
}

// ---------- Bibliographie (ouvrages du Président) ----------

export async function saveOuvrage(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const titre = str(formData, "titre");
  if (!titre) return;

  const annee = str(formData, "annee");
  const data = {
    titre,
    type: str(formData, "type") || "article",
    annee: annee ? parseInt(annee, 10) : null,
    url: optStr(formData, "url"),
    ordre: parseInt(str(formData, "ordre") || "0", 10) || 0,
  };
  if (id) await prisma.ouvrage.update({ where: { id }, data });
  else await prisma.ouvrage.create({ data });
  revalidatePath("/conseil");
  revalidatePath("/");
  redirect("/admin/bibliographie");
}

export async function deleteOuvrage(id: string) {
  await requireAdmin();
  await prisma.ouvrage.delete({ where: { id } });
  revalidatePath("/conseil");
  revalidatePath("/");
}

export async function deleteMembre(id: string) {
  await requireAdmin();
  const membre = await prisma.membreConseil.findUnique({
    where: { id },
    select: { portraitUrl: true },
  });
  await prisma.membreConseil.delete({ where: { id } });
  await deleteUpload(membre?.portraitUrl);
  revalidatePath("/conseil");
  revalidatePath("/");
}

// ---------- Messages de contact ----------

export async function markMessageLu(id: string, lu: boolean) {
  await requireAdmin();
  await prisma.contactMessage.update({ where: { id }, data: { lu } });
  revalidatePath("/admin/messages");
}

export async function deleteMessage(id: string) {
  await requireAdmin();
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
}

// ---------- Compte admin ----------

export async function changePassword(formData: FormData) {
  const uid = await requireAdmin();
  const current = str(formData, "current");
  const next = str(formData, "next");
  if (next.length < 10) return;

  const user = await prisma.user.findUnique({ where: { id: uid } });
  if (!user || !verifyPassword(current, user.passwordHash)) return;
  await prisma.user.update({
    where: { id: uid },
    data: { passwordHash: hashPassword(next) },
  });
  revalidatePath("/admin/compte");
}
