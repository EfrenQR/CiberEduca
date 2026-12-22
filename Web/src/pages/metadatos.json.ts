import type { APIRoute } from 'astro';
import { PROJECT_METADATA } from '../data/metadata';
import { MODULES_CATALOG } from '../data/site';

export const GET: APIRoute = () => {
  const payload = {
    ...PROJECT_METADATA,
    modules: MODULES_CATALOG.map((m) => ({
      moduleNumber: m.number,
      title: m.title,
      slug: m.slug,
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
