import imageUrlBuilder from '@sanity/image-url';
import { client } from './sanity';

const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}

export function fileUrlFor(source: any) {
  if (!source) return '';
  return source.asset?.url || '';
}
