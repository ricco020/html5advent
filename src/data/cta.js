// Affiliate offers - REAL, verified, trackable links only (no untracked fallback).
// Contabo CJ link verified full-chain (vpnsmith 99e1f7a, 2026-06-25): tkqlhce.com/click-101853517-<LINK_ID>.
// EPC drives prioritisation: Contabo (~46€) >> O2switch (3.84€) → Contabo primary on VPS/server pages.
export const OFFERS = {
  contabo: {
    // 25/11 : vente Black Friday Contabo ouverte (contabo.com/en/black-friday/, Core VPS des 4,40, VPS Plus 2 -20 %) :
    // lien CJ 17389597 pendant la fenetre, evalue au build, retour seul au lien EN 12454592 a tout build apres le 03/12 00h.
    url: (Date.now() >= Date.parse('2026-11-25T00:00:00+01:00') && Date.now() < Date.parse('2026-12-03T00:00:00+01:00'))
      ? 'https://www.tkqlhce.com/click-101853517-17389597'
      : 'https://www.tkqlhce.com/click-101853517-12454592', // Contabo VPS textlink EN (verified)
    // 23/12 : liens CJ par langue du meme programme (17058456 -> contabo.com/de/vps, 17248464 -> contabo.com/es/vps, 200 verifies audit 2312).
    byLang: { de: 'https://www.tkqlhce.com/click-101853517-17058456', es: 'https://www.tkqlhce.com/click-101853517-17248464' },
    label: 'Contabo',
    epc: 46,
  },
  infomaniak: {
    url: 'https://www.awin1.com/cread.php?awinmid=19231&awinaffid=979469',
    byLang: {
      en: 'https://www.awin1.com/cread.php?awinmid=19231&awinaffid=979469&ued=https%3A%2F%2Fwww.infomaniak.com%2Fen%2Fhosting%2Fweb-hosting',
      fr: 'https://www.awin1.com/cread.php?awinmid=19231&awinaffid=979469&ued=https%3A%2F%2Fwww.infomaniak.com%2Ffr%2Fhebergement%2Fhebergement-web',
      es: 'https://www.awin1.com/cread.php?awinmid=19231&awinaffid=979469&ued=https%3A%2F%2Fwww.infomaniak.com%2Fes%2Falojamiento%2Falojamiento-web',
    },
    label: 'Infomaniak',
    epc: 0.06,
  },
};

// Per-page cluster -> aligned offer + honest angle by locale. Only hosting/deploy pages get a CTA.
export const CTA_BY_CLUSTER = {
  // VPS / server / app hosting → Contabo (highest EPC, aligned with "need a server")
  'hosting': {
    slug: 'contabo',
    angle: {
      en: { title: 'Need a server for your project?', sub: 'Contabo - VPS from a few € / month, generous CPU & RAM.' },
      fr: { title: 'Besoin d’un serveur pour votre projet ?', sub: 'Contabo - VPS à quelques € / mois, CPU et RAM généreux.' },
      es: { title: '¿Necesitas un servidor para tu proyecto?', sub: 'Contabo - VPS desde unos € / mes, CPU y RAM generosos.' },
      de: { title: 'Brauchst du einen Server für dein Projekt?', sub: 'Contabo - VPS ab wenigen € / Monat, großzügig CPU & RAM.' },
      it: { title: 'Ti serve un server per il tuo progetto?', sub: 'Contabo - VPS da pochi € / mese, CPU e RAM generosi.' },
      pt: { title: 'Precisa de um servidor para o seu projeto?', sub: 'Contabo - VPS a partir de poucos € / mês, CPU e RAM generosos.' },
    },
  },
  // Static / JAMstack deploy → Infomaniak (European hosting & cloud)
  'deploy': {
    slug: 'infomaniak',
    angle: {
      en: { title: 'Deploy on European infrastructure', sub: 'Infomaniak - eco-friendly Swiss hosting & cloud.' },
      fr: { title: 'Déployez sur une infra européenne', sub: 'Infomaniak - hébergement et cloud suisses écoresponsables.' },
      es: { title: 'Despliega en infraestructura europea', sub: 'Infomaniak - alojamiento y nube suizos ecológicos.' },
      de: { title: 'Auf europäischer Infrastruktur deployen', sub: 'Infomaniak - umweltfreundliches Schweizer Hosting & Cloud.' },
      it: { title: 'Esegui il deploy su infrastruttura europea', sub: 'Infomaniak - hosting e cloud svizzeri ecologici.' },
      pt: { title: 'Faça deploy em infraestrutura europeia', sub: 'Infomaniak - hospedagem e cloud suíços ecológicos.' },
    },
  },
};

export function offerForCluster(cluster) {
  const c = CTA_BY_CLUSTER[cluster];
  if (!c) return null;
  const o = OFFERS[c.slug];
  if (!o) return null;
  return { slug: c.slug, angle: c.angle, ...o };
}
