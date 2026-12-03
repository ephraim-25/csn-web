import { del, put } from "@vercel/blob";
import { randomBytes } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const ALLOWED_EXT = new Set([".pdf", ".jpg", ".jpeg", ".png", ".webp"]);

// En production (token Blob défini) les fichiers vont sur Vercel Blob.
// BLOB_READ_WRITE_TOKEN est prioritaire ; CSN_READ_WRITE_TOKEN est accepté
// en alternative. Sans token, repli sur public/uploads/ (local uniquement).
const blobToken =
  process.env.BLOB_READ_WRITE_TOKEN ?? process.env.CSN_READ_WRITE_TOKEN;
const useBlob = Boolean(blobToken);

export async function saveUpload(
  file: File | null,
  folder: string,
): Promise<string | null> {
  if (!file || file.size === 0) return null;
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED_EXT.has(ext)) return null;

  const pathname = `${folder}/${Date.now()}-${randomBytes(6).toString("hex")}${ext}`;

  if (useBlob) {
    const blob = await put(pathname, file, {
      access: "public",
      token: blobToken,
    });
    return blob.url;
  }

  const dir = path.join(process.cwd(), "public", "uploads", folder);
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, path.basename(pathname)),
    Buffer.from(await file.arrayBuffer()),
  );
  return `/uploads/${pathname}`;
}

// Suppression best-effort : Blob si l'URL est distante, fichier local sinon.
export async function deleteUpload(url: string | null | undefined) {
  if (!url) return;
  try {
    if (url.includes("blob.vercel-storage.com")) {
      await del(url, { token: blobToken });
    } else if (url.startsWith("/uploads/")) {
      await unlink(path.join(process.cwd(), "public", url));
    }
  } catch {
    // Le nettoyage des fichiers orphelins ne doit jamais bloquer le CRUD.
  }
}
