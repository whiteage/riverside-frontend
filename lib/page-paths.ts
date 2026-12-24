import content from '@/data/content.json';
import { certificatePath } from './certificates';
import { contentPages, isArchivedOffer } from './content-pages';
import { resortMapPath } from './home-map-copy';

export const pagePaths = [
  '/', '/hotel/', '/booking/', resortMapPath,
  ...content.rooms.map(({ slug }) => `/hotel/${slug}/`),
  ...contentPages.map(({ path }) => path),
  certificatePath,
];

export const publicPagePaths = pagePaths.filter((path) => !isArchivedOffer(path));
