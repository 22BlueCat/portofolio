import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One .md file in src/content/projects = one project on the site.
export const CATEGORIES = ['Games', 'Video & Streaming', 'Social Media', 'Editorial', 'AR', 'Marketing', 'Research', 'Leadership', 'Fundraising', 'Entrepreneurship', 'Live Sound'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(CATEGORIES),
    where: z.string(),              // "ITU", "BA at UBB", "Freelance"...
    year: z.string(),               // "2025" or "2024 to 2025"
    role: z.string().optional(),
    team: z.string().optional(),
    time: z.string().optional(),    // how long it took, e.g. "2 months"    // team name or people
    tools: z.array(z.string()).default([]),
    summary: z.string(),            // one line, shown on the card
    cover: z.string().optional(),   // "/images/x/cover.jpg"
    gallery: z.array(z.string()).default([]),
    youtube: z.string().optional(), // YouTube video ID only
    videoTall: z.boolean().default(false), // portrait phone video
    poster: z.string().optional(),
    video: z.string().optional(),   // "/videos/x.mp4"
    play: z.string().optional(),    // playable HTML build, "/games/x.html"
    // Big number tiles, e.g. { label: 'Instagram followers', value: '4.2k', note: 'from 300' }
    stats: z.array(z.object({ label: z.string(), value: z.string(), note: z.string().optional() })).default([]),
    // Instagram, TikTok or YouTube links. They show as embedded posts.
    // Light post cards: a saved thumbnail that links to the post, no embed
    posts: z.array(z.object({ url: z.string(), img: z.string(), likes: z.string(), reel: z.boolean().default(false) })).default([]),
    embeds: z.array(z.string()).default([]),
    // Channels / pages: { name, url, followers }
    people: z.array(z.object({ name: z.string(), url: z.string(), followers: z.string().optional(), note: z.string().optional() })).default([]),
    // Partner logos: { name, src }, without src the name shows as a sticker
    logos: z.array(z.object({ name: z.string(), src: z.string().optional() })).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    featured: z.boolean().default(false), // true = top of the whole site, with a star
    pinned: z.boolean().default(false),   // true = first when its category is selected
    order: z.number().default(99),  // small number = shown first
  }),
});

export const collections = { projects };
