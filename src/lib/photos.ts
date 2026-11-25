// Les portraits des dirigeants ne sont affichés publiquement que si
// SHOW_MEMBER_PHOTOS=true est défini (préproduction / projection interne).
// En l'absence d'autorisation écrite du CSN, laisser la variable absente.
export function memberPhotosVisible(): boolean {
  return process.env.SHOW_MEMBER_PHOTOS === "true";
}
