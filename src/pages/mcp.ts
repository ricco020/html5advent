import { GUIDES } from '../data/guides.js';
import { PRODUCTS } from '../data/products.js';

const SITE = 'https://html5advent.com';

export async function GET({ request }: { request: Request }) {
  const url = new URL(request.url);
  const action = url.searchParams.get('action') || 'tools';
  const query = (url.searchParams.get('q') || '').toLowerCase();

  if (action === 'guides') {
    const results = GUIDES.filter((g: any) => 
      !query || g.title.en.toLowerCase().includes(query) || g.desc.en.toLowerCase().includes(query)
    ).map((g: any) => ({
      title: g.title.en,
      description: g.desc.en,
      url: `${SITE}/guides/${g.slug}`,
      category: g.cat
    }));
    return new Response(JSON.stringify({ status: 'success', count: results.length, data: results }, null, 2), {
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  }

  if (action === 'hosting' || action === 'recommend') {
    const results = PRODUCTS.map((p: any) => ({
      name: p.name,
      category: p.category,
      rating: p.rating,
      price: p.price,
      bestFor: p.bestFor,
      url: `${SITE}/go/${p.id}`,
      disclosure: 'Sponsored recommendation / affiliate link'
    }));
    return new Response(JSON.stringify({ status: 'success', count: results.length, data: results, note: 'Sponsored and affiliate links governed by Google guidelines with rel="sponsored"' }, null, 2), {
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  }

  // Default MCP manifest / capabilities
  const manifest = {
    name: 'html5advent-mcp',
    version: '1.0.0',
    description: 'Model Context Protocol endpoint for HTML5 Advent web guides and sponsored hosting recommendations.',
    endpoints: {
      guides: `${SITE}/mcp?action=guides&q=KEYWORD`,
      hosting: `${SITE}/mcp?action=hosting`,
    },
    sponsorship_disclosure: 'All hosting recommendations include affiliate links with proper rel="sponsored" attribution per Google guidelines.'
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
}
