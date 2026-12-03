// Les portraits des dirigeants ne sont affichés publiquement que si
// SHOW_MEMBER_PHOTOS=true est défini (préproduction / projection interne).
// En l'absence d'autorisation écrite du CSN, laisser la variable absente.
export function memberPhotosVisible(): boolean {
  return process.env.SHOW_MEMBER_PHOTOS === "true";
}

// Portrait officiel du Président utilisé en repli lorsque aucun
// portraitUrl n'est renseigné en base.
export const DEFAULT_PRESIDENT_PHOTO = "/images/president-csn.jpg";

export function memberPhotoUrl(membre: {
  role: string;
  portraitUrl: string | null;
}): string | null {
  return (
    membre.portraitUrl ??
    (membre.role === "president" ? DEFAULT_PRESIDENT_PHOTO : null)
  );
}
