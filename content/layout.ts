import { validMailto, validPhone, validUrl } from './links';

export type Picture = { src: string; alt: string; title?: string };
export type Value = string | Picture;
export type Block = {
  id: string;
  kind: 'original' | 'text' | 'photo' | 'split' | 'gallery' | 'action';
  name: string;
  hidden?: boolean;
  fields: Record<string, Value>;
};

export function isQuestion(block: Block) {
  return block.kind === 'original' && block.id.startsWith('faq-');
}

export function validLink(s: string) {
  if (/[\x00-\x1f\x7f\\]/.test(s)) return false;
  if (/^tel:/i.test(s)) return validPhone(s.slice(4), true);
  if (/^mailto:/i.test(s)) return validMailto(s.slice(7));
  return /^#[\p{L}\d_-][^\s#]*$/u.test(s) || validUrl(s, true, true);
}

export const validPhoto = (s: string) =>
  /^\/(?:media|assets|riverside|resort-map)\/[^?#\\]+\.(?:png|webp|jpe?g|avif)(?:\?[^#]*)?$/i.test(s) &&
  !s.includes('..');

export function mediaPath(url: string) {
  // Payload uses Next's trailingSlash setting even on file URLs.
  return new URL(url, 'http://localhost').pathname.replace(/\/$/, '');
}

export function layoutPhotos(layout: Block[]) {
  const sources = layout
    .filter((b) => !b.hidden)
    .flatMap((b) => Object.entries(b.fields).flatMap(([key, v]) =>
      typeof v === 'object' && validPhoto(v.src) && b.fields[key + '.hidden'] !== '1' ? [v.src] : []
    ));
  return [...new Set(sources)];
}

export class PageModel {
  readonly defaults: Block[] = [];
  constructor(readonly saved?: Block[], readonly live = false) {}

  section<T>(id: string, name: string, data: T): T {
    const fields: Block['fields'] = {};
    this.defaults.push({ id, name, kind: 'original', fields });
    const saved = this.saved?.find((b) => b.id === id && b.kind === 'original');
    const edits = saved?.fields;
    function populate(item: unknown, key: string): unknown {
      if (typeof item === 'string' || (item && typeof item === 'object' && 'src' in item && 'alt' in item)) {
        const original = item as Value;
        fields[key] = original;
        const edit = edits?.[key];
        return typeof edit === typeof original ? edit : original;
      }
      if (Array.isArray(item)) return item.map((value, i) => populate(value, key + '.' + i));
      if (item && typeof item === 'object')
        return Object.fromEntries(Object.entries(item).map(([k, v]) => [k, populate(v, key ? key + '.' + k : k)]));
      return item;
    }
    return populate(data, '') as T;
  }

  get layout() {
    return this.saved ?? this.defaults;
  }
  visible(id: string) {
    return this.layout.some((b) => b.id === id && !b.hidden);
  }
}
