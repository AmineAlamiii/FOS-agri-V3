/**
 * Relais régionaux de la FOS-Agri (source partagée).
 *
 * Les valeurs proviennent du bloc « Spécialités au niveau régional » du centre
 * médico-social (src/features/prestations/data/prestations.content.js), lignes
 * « Relais régional » et « Téléphone du relais ».
 *
 * `regionName` reprend EXACTEMENT le `fr.name` des régions de `siteData.regions`
 * (les `key` de siteData suivent les identifiants du SVG et ne correspondent pas
 * aux noms affichés : la correspondance se fait donc toujours par le nom).
 *
 * `relay: null` = relais en cours de désignation (aucun nom ni téléphone).
 */
export const REGIONAL_RELAYS = [
  { regionName: 'Béni Mellal-Khénifra', relay: 'MME MALIHI AMAL', phone: '0657 83 18 94', phoneHref: 'tel:+212657831894' },
  { regionName: 'Casablanca-Settat', relay: 'GUADDA MOHAMED', phone: '06 57 83 16 36', phoneHref: 'tel:+212657831636' },
  { regionName: 'Dakhla-Oued Ed-Dahab', relay: 'MINA SAAD ALLAH', phone: '0657 83 17 87', phoneHref: 'tel:+212657831787' },
  { regionName: 'Drâa-Tafilalet', relay: 'BRITEL ABDESSAMAD', phone: '06 68 90 90 84', phoneHref: 'tel:+212668909084' },
  { regionName: 'Fès-Meknès', relay: 'SAID AIT BERRI', phone: '0657 83 20 37', phoneHref: 'tel:+212657832037' },
  { regionName: 'Guelmim-Oued Noun', relay: 'LATIF AIDA', phone: '0657 83 15 04', phoneHref: 'tel:+212657831504' },
  { regionName: 'Laâyoune-Sakia El Hamra', relay: 'MOUSSAOUI MOHAMED ALI', phone: '0657 83 20 46', phoneHref: 'tel:+212657832046' },
  { regionName: 'Marrakech-Safi', relay: 'SERFATI CHAKIB', phone: '06 57 83 17 37', phoneHref: 'tel:+212657831737' },
  { regionName: "L'Oriental", relay: 'RACHID BOUNOUA', phone: '0657 83 17 02', phoneHref: 'tel:+212657831702' },
  { regionName: 'Rabat-Salé-Kénitra', relay: 'EL BERIRI SAMIRA', phone: '06 57 83 16 63', phoneHref: 'tel:+212657831663' },
  { regionName: 'Souss-Massa', relay: null, phone: null, phoneHref: null },
  { regionName: 'Tanger-Tétouan-Al Hoceïma', relay: null, phone: null, phoneHref: null }
];

/** Relais d'une région, retrouvé par son nom français (`fr.name` de siteData.regions). */
export function getRelayByRegionName(regionName) {
  if (!regionName) return null;
  return REGIONAL_RELAYS.find((item) => item.regionName === regionName) || null;
}
