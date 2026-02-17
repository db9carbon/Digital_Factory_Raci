import { z } from 'zod';
import { insertPhaseSchema, insertStageSchema, insertRoleSchema, phases, stages, roles } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  phases: {
    list: {
      method: 'GET' as const,
      path: '/api/phases' as const,
      responses: {
        200: z.array(z.custom<typeof phases.$inferSelect>()),
      },
    },
  },
  stages: {
    list: {
      method: 'GET' as const,
      path: '/api/stages' as const,
      responses: {
        200: z.array(z.custom<typeof stages.$inferSelect>()),
      },
    },
  },
  roles: {
    list: {
      method: 'GET' as const,
      path: '/api/roles' as const,
      responses: {
        200: z.array(z.custom<typeof roles.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
