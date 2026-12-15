import { defineCollection, z } from 'astro:content';

const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  contributors: z.array(z.string()).default([]),
  github: z.string().url().optional(),
  pdf: z.string().optional(),
  thumbnail: z.string().optional(),
  featured: z.boolean().default(false),
  media: z
    .array(
      z.object({
        type: z.enum(['image', 'gif', 'video', 'pdf']),
        src: z.string(),
        alt: z.string().optional(),
        poster: z.string().optional(),
        caption: z.string().optional(),
      })
    )
    .default([]),
  theme: z
    .object({
      background: z.string(),
      surface: z.string(),
      accent: z.string(),
      accentDark: z.string(),
      text: z.string(),
      muted: z.string(),
      font: z.string(),
      shape: z.enum(['rounded', 'chamfer']).optional(),
      style: z.enum(['flat', 'aero']).optional(),
      wallpaper: z.string().optional(),
    })
    .optional(),
});

const projects = defineCollection({ type: 'content', schema: projectSchema });
const researchWork = defineCollection({ type: 'content', schema: projectSchema });

export const collections = { projects, 'research-work': researchWork };
