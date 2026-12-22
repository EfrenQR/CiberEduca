import type { APIRoute } from 'astro';
import { PROJECT_METADATA } from '../data/metadata';
import { MODULES_CATALOG } from '../data/site';

export const GET: APIRoute = () => {
  const base = PROJECT_METADATA.publicationUrl.replace(/\/$/, '');
  const payload = {
    ...PROJECT_METADATA,
    modules: MODULES_CATALOG.map((m) => {
      const padded = String(m.number).padStart(2, '0');
      return {
        moduleNumber: m.number,
        title: m.title,
        slug: m.slug,
        moduleUrl: `${base}/modulos/${m.slug}/`,
        infographicUrl: `${base}/infografias/infografia-${padded}.png`,
        guidePdfUrl: `${base}/guias/guia-${padded}.pdf`,
        evaluationUrl: `${base}/evaluaciones/${m.slug}/`,
        offlineEvaluationUrl: `${base}/evaluaciones/evaluacion-${padded}.md`,
      };
    }),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
