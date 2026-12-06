/**
 * Cloudflare Pages Function: abre a raiz "/" no idioma do visitante.
 *
 * Ordem: 1) idioma que o visitante já escolheu (cookie hsr_lang)
 *        2) idioma do navegador (Accept-Language), o sinal mais fiável
 *        3) país (cf-ipcountry) só se o navegador não disser nada útil
 *        4) português por defeito (também para motores de busca sem Accept-Language)
 */
const LANGS = ['pt', 'en', 'fr'] as const;
type Lang = (typeof LANGS)[number];

const FR_COUNTRIES = new Set(['FR', 'BE', 'CH', 'LU', 'MC', 'SN', 'CI', 'CM', 'GA', 'CG', 'CD', 'BJ', 'TG', 'ML', 'BF', 'NE', 'GN', 'MG', 'HT', 'DJ']);
const PT_COUNTRIES = new Set(['PT', 'BR', 'AO', 'MZ', 'CV', 'ST', 'GW', 'TL']);

const isLang = (v: string | undefined | null): v is Lang => !!v && (LANGS as readonly string[]).includes(v);

function fromAcceptLanguage(header: string | null): Lang | 'other' | null {
  if (!header) return null;
  const parts = header
    .split(',')
    .map((p) => {
      const [tag, ...params] = p.trim().split(';');
      const q = Number(params.find((x) => x.trim().startsWith('q='))?.split('=')[1] ?? 1);
      return { code: tag.slice(0, 2).toLowerCase(), q: Number.isNaN(q) ? 0 : q };
    })
    .filter((x) => x.code && x.code !== '*')
    .sort((a, b) => b.q - a.q);
  for (const { code } of parts) if (isLang(code)) return code;
  return parts.length ? 'other' : null;
}

export const onRequestGet = ({ request }: { request: Request }) => {
  const cookieLang = request.headers.get('Cookie')?.match(/(?:^|;\s*)hsr_lang=(pt|en|fr)/)?.[1];
  let lang: Lang | undefined = isLang(cookieLang) ? cookieLang : undefined;

  if (!lang) {
    const accept = fromAcceptLanguage(request.headers.get('Accept-Language'));
    if (isLang(accept)) lang = accept;
    else {
      const country = request.headers.get('cf-ipcountry')?.toUpperCase() ?? '';
      if (PT_COUNTRIES.has(country)) lang = 'pt';
      else if (FR_COUNTRIES.has(country)) lang = 'fr';
      else lang = accept === 'other' ? 'en' : 'pt';
    }
  }

  const url = new URL(request.url);
  return new Response(null, {
    status: 302,
    headers: {
      Location: `/${lang}/${url.search}`,
      Vary: 'Accept-Language, Cookie',
      'Cache-Control': 'private, no-store',
    },
  });
};
