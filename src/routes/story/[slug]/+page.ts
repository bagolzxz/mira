import { error } from '@sveltejs/kit';
import { findSeed, SEED_STORIES } from '$lib/stories';
import type { PageLoad } from './$types';

export const prerender = true;

export const entries = () => SEED_STORIES.map((s) => ({ slug: s.slug }));

export const load: PageLoad = ({ params }) => {
  const story = findSeed(params.slug);
  if (!story) throw error(404, `No story found with the slug "${params.slug}".`);
  return { story };
};
