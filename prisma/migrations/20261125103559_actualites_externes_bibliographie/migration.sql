-- AlterTable
ALTER TABLE "Article" ADD COLUMN "source" TEXT;
ALTER TABLE "Article" ADD COLUMN "urlExterne" TEXT;

-- AlterTable
ALTER TABLE "MembreConseil" ADD COLUMN "rechercheUrl" TEXT;

-- CreateTable
CREATE TABLE "Ouvrage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "titre" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'article',
    "annee" INTEGER,
    "url" TEXT,
    "ordre" INTEGER NOT NULL DEFAULT 0
);
