import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const modulos = defineCollection({
  loader: glob({ pattern: 'modulo-*.md', base: './src/content/modulos' }),
  schema: z.object({
    title: z.string(),
    moduleNumber: z.number().int().min(1).max(6),
    slug: z.string(),
    category: z.string(),
    objective: z.string(),
    summary: z.string(),
    status: z.enum(['pendiente', 'disponible']),
    authorReview: z.boolean(),
    aiAssisted: z.boolean(),
    references: z.array(z.string()),
    license: z.string(),
    licenseUrl: z.url(),
    licenseApproved: z.boolean(),
    licenseBadge: z.string(),
    licenseBadgeSource: z.url(),
    creationYear: z.number().int(),
    projectAuthors: z.array(z.string()),
    projectUrl: z.url(),
    publicationUrl: z.string().nullable(),
    publicationStatus: z.string(),
    licenseScope: z.string(),
  }),
});

const infografias = defineCollection({
  loader: glob({ pattern: 'infografia-*.json', base: './src/content/infografias' }),
  schema: z.object({
    title: z.string(),
    moduleNumber: z.number().int().min(1).max(6),
    slug: z.string(),
    filename: z.string(),
    width: z.number().int(),
    height: z.number().int(),
    language: z.string(),
    level: z.string(),
    version: z.string(),
    infographicAlt: z.string(),
    infographicDescription: z.string(),
    projectAuthors: z.array(z.string()),
    aiAssisted: z.boolean(),
    authorReview: z.boolean(),
    status: z.string(),
    licenseApproved: z.boolean(),
    licenseUrl: z.url(),
    references: z.array(z.string()),
    origin: z.string(),
    publicationUrl: z.string().nullable(),
    designTemplateApproved: z.boolean(),
    license: z.string(),
    licenseScope: z.string(),
    licenseBadge: z.string(),
    licenseBadgeSource: z.url(),
    creationYear: z.number().int(),
    projectUrl: z.url(),
    publicationStatus: z.string(),
  }),
});

const infografiasAccesibilidad = defineCollection({
  loader: glob({ pattern: 'infografia-*-accesibilidad.md', base: './src/content/infografias-accesibilidad' }),
  schema: z.looseObject({}),
});

const guiasMeta = defineCollection({
  loader: glob({ pattern: 'guia-*.json', base: './src/content/guias-meta' }),
  schema: z.object({
    title: z.string(),
    moduleNumber: z.number().int().min(1).max(6),
    slug: z.string(),
    guidePdf: z.string(),
    guideText: z.string(),
    guideObjective: z.string(),
    language: z.string(),
    level: z.string(),
    version: z.string(),
    creationYear: z.number().int(),
    projectAuthors: z.array(z.string()),
    projectUrl: z.url(),
    publicationUrl: z.string().nullable(),
    publicationStatus: z.string(),
    status: z.string(),
    authorReview: z.boolean(),
    aiAssisted: z.boolean(),
    license: z.string(),
    licenseApproved: z.boolean(),
    licenseUrl: z.url(),
    licenseScope: z.string(),
    licenseBadge: z.string(),
    licenseBadgeSource: z.url(),
    origin: z.string(),
    references: z.array(z.string()),
    accessibility: z.string(),
  }),
});

const guias = defineCollection({
  loader: glob({ pattern: 'guia-*.md', base: './src/content/guias' }),
  schema: z.looseObject({}),
});

const evaluaciones = defineCollection({
  loader: glob({ pattern: 'evaluacion-*.json', base: './src/content/evaluaciones' }),
  schema: z.object({
    title: z.string(),
    moduleNumber: z.number().int().min(1).max(6),
    slug: z.string(),
    language: z.string(),
    level: z.string(),
    version: z.string(),
    creationYear: z.number().int(),
    projectAuthors: z.array(z.string()),
    projectUrl: z.url(),
    publicationUrl: z.string().nullable(),
    publicationStatus: z.string(),
    status: z.string(),
    authorReview: z.boolean(),
    aiAssisted: z.boolean(),
    license: z.string(),
    licenseApproved: z.boolean(),
    licenseUrl: z.url(),
    licenseScope: z.string(),
    licenseBadge: z.string(),
    licenseBadgeSource: z.url(),
    references: z.array(z.string()),
    objective: z.string(),
    activityType: z.string(),
    estimatedMinutes: z.number().int(),
    questions: z.array(
      z.object({
        id: z.string(),
        type: z.literal('singleChoice'),
        prompt: z.string(),
        options: z.array(
          z.object({
            id: z.string(),
            text: z.string(),
          })
        ),
        correctOptionId: z.string(),
        feedback: z.string(),
      })
    ),
    caseStudy: z.object({
      scenario: z.string(),
      task: z.string(),
      criteria: z.array(z.string()),
      responseOptions: z.array(z.string()),
      scoring: z.string(),
    }),
    origin: z.string(),
    accessibility: z.string(),
    privacy: z.string(),
    scoring: z.object({
      pointsPerQuestion: z.number().int(),
      maximum: z.number().int(),
      interpretation: z.array(
        z.object({
          min: z.number().int(),
          max: z.number().int(),
          label: z.string(),
        })
      ),
    }),
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/paginas' }),
  schema: z.looseObject({}),
});

export const collections = {
  modulos,
  infografias,
  infografiasAccesibilidad,
  guiasMeta,
  guias,
  evaluaciones,
  paginas,
};
