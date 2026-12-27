import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

const newestFirst = (a: Post, b: Post) => b.data.date.getTime() - a.data.date.getTime();

/** All published entries, newest first. */
export async function getEntries() {
  return (await getCollection('blog', ({ data }) => !data.draft)).sort(newestFirst);
}

/** An entry gets its own page once there is text below its front matter. */
export const hasPage = (post: Post) => Boolean(post.body?.trim());

export async function getPosts() {
  return (await getEntries()).filter(hasPage);
}

export async function getWork() {
  return (await getEntries()).filter((post) => post.data.tags.includes('work'));
}

export const paragraphs = (text: string) => text.trim().split(/\n\s*\n/);
