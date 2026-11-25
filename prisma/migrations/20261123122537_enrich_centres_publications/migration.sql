-- AlterTable
ALTER TABLE "Centre" ADD COLUMN "domaine" TEXT;
ALTER TABLE "Centre" ADD COLUMN "sigle" TEXT;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Publication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "titre" TEXT NOT NULL,
    "description" TEXT,
    "type" TEXT NOT NULL DEFAULT 'revue',
    "fichierUrl" TEXT,
    "couvertureUrl" TEXT,
    "annee" INTEGER,
    "publieLe" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "statut" TEXT NOT NULL DEFAULT 'publie',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Publication" ("annee", "couvertureUrl", "createdAt", "description", "fichierUrl", "id", "publieLe", "statut", "titre", "type") SELECT "annee", "couvertureUrl", "createdAt", "description", "fichierUrl", "id", "publieLe", "statut", "titre", "type" FROM "Publication";
DROP TABLE "Publication";
ALTER TABLE "new_Publication" RENAME TO "Publication";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
