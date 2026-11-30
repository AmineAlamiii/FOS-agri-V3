/**
 * Offres de recrutement de la FOS-Agri.
 *
 * Aucune offre n'est publiée pour le moment : la page affiche alors son message
 * « Aucune offre de recrutement n'est publiée pour le moment. ».
 *
 * Format d'une offre :
 * {
 *   id: 'chef-de-projet-2026',
 *   reference: 'FOS/RH/2026/01',
 *   publishedAt: '15/01/2026',          // JJ/MM/AAAA
 *   deadline: '31/01/2026',             // JJ/MM/AAAA
 *   location: 'Rabat',
 *   pdf: 'assets/recrutement/xxx.pdf',  // avis de recrutement (PDF)
 *   fr: { title: 'Chef de projet', summary: 'Résumé du poste…' },
 *   ar: { title: '…', summary: '…' },
 *   zgh: { title: '…', summary: '…' }
 * }
 *
 * Les trois langues (fr, ar, zgh) doivent toujours être renseignées.
 */
export const RECRUITMENT_OFFERS = [];
