import { Fragment, type ReactNode } from 'react';
import { PhotoGallery } from '@/components/content/photo-gallery';
import { CoverImage } from '@/components/cover-image';
import { localizedPath, type Locale } from '@/lib/locales';
import { validLink, validPhoto, type PageModel, type Block, type Picture } from './layout';
import styles from './blocks.module.css';

function ExtraBlock({ block, locale }: { block: Block; locale: Locale }) {
  const { fields, kind } = block;
  const text = (key: string) => (typeof fields[key] === 'string' ? fields[key] : '');
  const photos = Object.entries(fields).flatMap(([key, value]): Picture[] =>
    typeof value === 'object' && validPhoto(value.src) && fields[key + '.hidden'] !== '1' ? [value] : []
  );
  if (kind === 'gallery' && !photos.length) return null;
  const title = text('title');
  const body = text('body');
  const href = text('href');
  return (
    <section className={styles.extra} data-kind={kind}>
      <div className={`container ${styles.inner}`}>
        {(title || body || href) && (
          <div>
            {title && <h2>{title}</h2>}
            {body && <p>{body}</p>}
            {href && validLink(href) && (
              <a className="button" href={localizedPath(href, locale)}>
                {text('button')}
              </a>
            )}
          </div>
        )}
        {kind === 'gallery' ? (
          <PhotoGallery locale={locale} photos={photos} />
        ) : (
          photos[0] && (
            <div className={styles.image}>
              <CoverImage
                src={photos[0].src}
                alt={photos[0].alt}
                sizes={kind === 'split' ? '(min-width: 48rem) 46vw, 92vw' : '92vw'}
              />
            </div>
          )
        )}
      </div>
    </section>
  );
}

export function Blocks({ model, locale, sections }: { model: PageModel; locale: Locale; sections: Record<string, ReactNode> }) {
  return model.layout
    .filter((b) => !b.hidden)
    .map((block) => (
      <Fragment key={block.id}>
        {model.live && <span hidden data-live-block={block.id} />}
        {block.kind === 'original' ? (
          Object.hasOwn(sections, block.id) && sections[block.id]
        ) : (
          <ExtraBlock block={block} locale={locale} />
        )}
      </Fragment>
    ));
}
