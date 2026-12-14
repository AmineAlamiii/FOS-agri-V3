/**
 * Démonstration « mon espace » (adhérent fictif).
 * Active par défaut ; les scripts de déploiement du VPS la retirent du site publié
 * avec VITE_MEMBER_DEMO=off (voir aussi vite.config.js).
 */
export const MEMBER_DEMO = import.meta.env.VITE_MEMBER_DEMO !== 'off';
