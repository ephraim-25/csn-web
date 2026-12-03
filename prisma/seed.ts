// Seed : compte admin + contenu institutionnel réel du CSN.
// Usage : ADMIN_EMAIL=admin@csn.cd ADMIN_PASSWORD=... npx tsx prisma/seed.ts
// Le seed recrée les tables de contenu (centres, membres, publications).
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/password";

const prisma = new PrismaClient();

const DOMAINES = {
  ST: "Sciences et Technologies",
  VIE: "Sciences de la Vie et Santé",
  ENV: "Environnement et Ressources Naturelles",
  SHS: "Sciences Humaines et Sociales",
  MULTI: "Centres Multidisciplinaires",
  INNOV: "Innovation et Financement",
} as const;

type CentreSeed = {
  sigle: string;
  nom: string;
  domaine: string;
  ville?: string;
  ordre: number;
};

const CENTRES: CentreSeed[] = [
  // Sciences et Technologies (8)
  { sigle: "CGEA", nom: "Commissariat Général à l'Énergie Atomique", domaine: DOMAINES.ST, ville: "Kinshasa", ordre: 1 },
  { sigle: "CNPRI", nom: "Comité National de Protection contre les Rayonnements Ionisants", domaine: DOMAINES.ST, ville: "Kinshasa", ordre: 2 },
  { sigle: "CNT", nom: "Centre National de Télédétection", domaine: DOMAINES.ST, ville: "Kinshasa", ordre: 3 },
  { sigle: "CoE/CBRN", nom: "Centre d'Excellence Chimique, Biologique, Radiologique et Nucléaire", domaine: DOMAINES.ST, ville: "Kinshasa", ordre: 4 },
  { sigle: "CRG", nom: "Centre de Recherche en Géophysique", domaine: DOMAINES.ST, ville: "Kinshasa", ordre: 5 },
  { sigle: "CRGM", nom: "Centre de Recherches Géologiques et Minières", domaine: DOMAINES.ST, ville: "Kinshasa", ordre: 6 },
  { sigle: "CRSAT", nom: "Centre de Recherche en Sciences Appliquées et Technologiques", domaine: DOMAINES.ST, ville: "Kinshasa", ordre: 7 },
  { sigle: "IGC", nom: "Institut Géographique du Congo", domaine: DOMAINES.ST, ville: "Kinshasa", ordre: 8 },
  // Sciences de la Vie et Santé (7)
  { sigle: "CAV", nom: "Centre Antivenimeux", domaine: DOMAINES.VIE, ville: "Kinshasa", ordre: 9 },
  { sigle: "CNRSBD", nom: "Centre National de Recherche en Sciences Buccodentaires", domaine: DOMAINES.VIE, ville: "Kinshasa", ordre: 10 },
  { sigle: "CRAA", nom: "Centre de Recherche Agroalimentaire", domaine: DOMAINES.VIE, ville: "Kinshasa", ordre: 11 },
  { sigle: "CRMN", nom: "Centre de Recherche sur les Maladies Nutritionnelles", domaine: DOMAINES.VIE, ville: "Gemena", ordre: 12 },
  { sigle: "CRSARP", nom: "Centre de Recherche, de Sélection, d'Adaptation des Ruminants et Porcins", domaine: DOMAINES.VIE, ville: "Luputa", ordre: 13 },
  { sigle: "INERA", nom: "Institut National pour l'Étude et la Recherche Agronomique", domaine: DOMAINES.VIE, ville: "Kinshasa", ordre: 14 },
  { sigle: "IRSS", nom: "Institut de Recherche en Sciences de la Santé", domaine: DOMAINES.VIE, ville: "Kinshasa", ordre: 15 },
  // Environnement et Ressources Naturelles (5)
  { sigle: "CREE", nom: "Centre de Recherche en Eau et Environnement", domaine: DOMAINES.ENV, ville: "Kinshasa", ordre: 16 },
  { sigle: "CREF", nom: "Centre de Recherche en Écologie et Foresterie", domaine: DOMAINES.ENV, ville: "Mabali", ordre: 17 },
  { sigle: "CRH", nom: "Centre de Recherche en Hydrobiologie", domaine: DOMAINES.ENV, ville: "Uvira", ordre: 18 },
  { sigle: "CRSN", nom: "Centre de Recherche en Sciences Naturelles", domaine: DOMAINES.ENV, ville: "Lwiro", ordre: 19 },
  { sigle: "OVG", nom: "Observatoire Volcanologique de Goma", domaine: DOMAINES.ENV, ville: "Goma", ordre: 20 },
  // Sciences Humaines et Sociales (4)
  { sigle: "CREM", nom: "Centre de Recherche sur l'Enseignement de la Mathématique", domaine: DOMAINES.SHS, ville: "Kinshasa", ordre: 21 },
  { sigle: "CRESH", nom: "Centre de Recherche en Sciences Humaines", domaine: DOMAINES.SHS, ville: "Kinshasa", ordre: 22 },
  { sigle: "CRLCA", nom: "Centre de Recherche en Langue et Culture Africaine", domaine: DOMAINES.SHS, ville: "Kisangani", ordre: 23 },
  { sigle: "CRSS", nom: "Centre de Recherche en Sciences Sociales", domaine: DOMAINES.SHS, ville: "Bandundu", ordre: 24 },
  // Centres Multidisciplinaires (4)
  { sigle: "CRIPM", nom: "Centre de Recherche Interdisciplinaire et Pédagogique", domaine: DOMAINES.MULTI, ville: "Matadi", ordre: 25 },
  { sigle: "CRMD", nom: "Centre de Recherche Multidisciplinaire de Bunia", domaine: DOMAINES.MULTI, ville: "Bunia", ordre: 26 },
  { sigle: "CRMD", nom: "Centre de Recherche Multidisciplinaire de Matadi", domaine: DOMAINES.MULTI, ville: "Matadi", ordre: 27 },
  { sigle: "INADEP", nom: "Institut Africain d'Études Prospectives", domaine: DOMAINES.MULTI, ville: "Kinshasa", ordre: 28 },
  // Innovation et Financement (2)
  { sigle: "FNRSIT", nom: "Fonds National de la Recherche Scientifique et Innovation Technologique", domaine: DOMAINES.INNOV, ville: "Kinshasa", ordre: 29 },
  { sigle: "IGSC", nom: "Incubateur du Génie Scientifique Congolais", domaine: DOMAINES.INNOV, ville: "Kinshasa", ordre: 30 },
];

const PUBLICATIONS = [
  {
    titre: "Revue Congolaise des Sciences et Technologies (RCST)",
    type: "revue",
    annee: null,
  },
  {
    titre: "Bulletin « Sciences et Innovations Technologiques »",
    type: "bulletin",
    annee: null,
  },
  {
    titre: "Annuaire des chercheurs",
    type: "annuaire",
    annee: null,
  },
];

async function main() {
  // --- Compte administrateur ---
  const email = (process.env.ADMIN_EMAIL ?? "admin@csn.cd").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "csn-admin-2026";
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      passwordHash: hashPassword(password),
      nom: "Administrateur",
    },
  });
  console.log(`Admin : ${user.email}`);

  // --- Centres (30) ---
  await prisma.centre.deleteMany();
  await prisma.centre.createMany({
    data: CENTRES.map((c) => ({
      sigle: c.sigle,
      nom: c.nom,
      domaine: c.domaine,
      ville: c.ville ?? null,
      ordre: c.ordre,
    })),
  });
  console.log(`${CENTRES.length} centres créés.`);

  // --- Membres du Conseil ---
  await prisma.membreConseil.deleteMany();
  await prisma.membreConseil.createMany({
    data: [
      {
        nom: "Prof. Pius Mpiana Tshimankinda",
        role: "president",
        organe: "presidium",
        portraitUrl: null, // repli : /images/president-csn.jpg (voir src/lib/photos.ts)
        rechercheUrl:
          "https://www.researchgate.net/profile/Pius-Tshimankinda-Mpiana",
        ordre: 1,
      },
      {
        nom: "Me Johnny Kabeya Bajika",
        role: "secretaire",
        organe: "secretariat",
        ordre: 1,
      },
    ],
  });
  console.log("Dirigeants créés.");

  // --- Publications ---
  await prisma.publication.deleteMany();
  await prisma.publication.createMany({
    data: PUBLICATIONS.map((p) => ({ ...p })),
  });
  console.log(`${PUBLICATIONS.length} publications créées.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
