// Construit un lien interne qui fonctionne avec l'adresse /mon-cv/ de GitHub Pages.
export function lien(chemin = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const suite = chemin.replace(/^\//, '');
  return `${base}/${suite}`;
}
