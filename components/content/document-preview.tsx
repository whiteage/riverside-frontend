'use client';

import Image from 'next/image';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import type { Locale } from '@/lib/locales';
import { clampDocumentZoom, maximumDocumentZoom, useDocumentGestures } from './document-gestures';
import styles from './content.module.css';
import previewStyles from './document-preview.module.css';

const labels = {
  ru: { close: 'Закрыть окно', original: 'Открыть оригинал', loading: 'Загрузка…', error: 'Документ не загрузился.', page: 'Страница', previous: 'Предыдущая страница', next: 'Следующая страница', zoom: 'Масштаб', decrease: 'Уменьшить', increase: 'Увеличить' },
  en: { close: 'Close viewer', original: 'Open original', loading: 'Loading…', error: 'The document could not be loaded.', page: 'Page', previous: 'Previous page', next: 'Next page', zoom: 'Zoom', decrease: 'Zoom out', increase: 'Zoom in' },
  de: { close: 'Ansicht schließen', original: 'Original öffnen', loading: 'Wird geladen …', error: 'Das Dokument konnte nicht geladen werden.', page: 'Seite', previous: 'Vorherige Seite', next: 'Nächste Seite', zoom: 'Zoom', decrease: 'Verkleinern', increase: 'Vergrößern' },
  zh: { close: '关闭预览', original: '打开原件', loading: '正在加载…', error: '无法加载文档。', page: '页码', previous: '上一页', next: '下一页', zoom: '缩放', decrease: '缩小', increase: '放大' },
} satisfies Record<Locale, Record<string, string>>;

type PreviewImages = { files: readonly string[]; width: number; height: number };

function DocumentPages({ href, images, title, copy, fullscreen }: {
  href: string; images?: PreviewImages; title: string; copy: (typeof labels)[Locale]; fullscreen?: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [width, setWidth] = useState(0);
  const [pdf, setPdf] = useState<PDFDocumentProxy>();
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [paintedPage, setPaintedPage] = useState(0);
  const [failed, setFailed] = useState(false);
  const totalPages = images?.files.length ?? pdf?.numPages ?? 0;
  const fittedWidth = Math.min(width, fullscreen ? 1440 : 760);
  const move = useCallback((offset: number) => {
    setPage((current) => Math.min(totalPages || 1, Math.max(1, current + offset)));
  }, [totalPages]);

  useDocumentGestures(viewport, images ? image : canvas, zoom, setZoom, move);

  useEffect(() => {
    const target = viewport.current;
    if (!target) return;

    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (images) return;
    let active = true;
    let task: PDFDocumentLoadingTask | undefined;

    async function load() {
      try {
        const { getDocument, GlobalWorkerOptions } = await import('pdfjs-dist');
        if (!active) return;
        GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href;
        task = getDocument({ url: href });
        const document = await task.promise;
        if (active) setPdf(document);
      } catch {
        if (active) setFailed(true);
      }
    }

    void load();
    return () => {
      active = false;
      void task?.destroy().catch(() => {});
    };
  }, [href, images]);

  useEffect(() => {
    viewport.current?.scrollTo(0, 0);
    if (images) setFailed(false);
  }, [page, images]);

  useEffect(() => {
    const target = canvas.current;
    if (!pdf || !target || fittedWidth <= 0) return;
    let active = true;
    let task: RenderTask | undefined;

    const render = async () => {
      try {
        setFailed(false);
        const sheet = await pdf.getPage(page);
        if (!active) return;

        const natural = sheet.getViewport({ scale: 1 });
        const scale = fittedWidth * zoom / natural.width;
        const view = sheet.getViewport({ scale });
        const density = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(9_000_000 / (view.width * view.height)));
        const buffer = window.document.createElement('canvas');
        buffer.width = Math.ceil(view.width * density);
        buffer.height = Math.ceil(view.height * density);
        target.style.width = `${view.width}px`;
        target.style.height = `${view.height}px`;
        task = sheet.render({ canvas: buffer, viewport: view, transform: [density, 0, 0, density, 0, 0] });
        await task.promise;
        if (!active) return;

        target.width = buffer.width;
        target.height = buffer.height;
        target.getContext('2d')?.drawImage(buffer, 0, 0);
        buffer.width = 0;
        buffer.height = 0;
        setPaintedPage(page);
      } catch {
        if (active) setFailed(true);
      }
    };

    void render();
    return () => {
      active = false;
      task?.cancel();
    };
  }, [page, pdf, fittedWidth, zoom]);

  const ready = paintedPage === page && width > 0 && !failed;
  const imageWidth = fittedWidth * zoom;
  const pageDescription = totalPages === 1 ? title : `${title} · ${copy.page} ${page}`;

  return (
    <div className={styles.documentReader} onKeyDown={(event) => {
      if (!totalPages || zoom > 1 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }}>
      <div className={styles.documentViewport} ref={viewport} tabIndex={0} aria-label={copy.page} aria-busy={!ready && !failed} data-zoomed={zoom > 1 || undefined}>
        {!ready && <p className={styles.documentStatus} role="status">{failed ? copy.error : copy.loading}</p>}
        {images ? (
          <Image
            ref={image}
            src={images.files[page - 1]}
            alt={pageDescription}
            title={pageDescription}
            width={images.width}
            height={images.height}
            style={{ width: imageWidth, height: imageWidth * images.height / images.width }}
            hidden={!ready}
            sizes={width ? `${Math.ceil(imageWidth)}px` : '(max-width: 760px) 100vw, 760px'}
            quality={90}
            loading="eager"
            onLoad={() => setPaintedPage(page)}
            onError={() => setFailed(true)}
          />
        ) : <canvas ref={canvas} hidden={!ready} role="img" aria-label={pageDescription} />}
      </div>
      <div className={`${styles.lightboxBar} ${styles.documentToolbar}`}>
        <div className={styles.documentControls} role="group" aria-label={copy.page}>
          <button type="button" aria-label={copy.previous} disabled={page === 1} onClick={() => move(-1)}>←</button>
          <output>{totalPages ? `${page} / ${totalPages}` : '–'}</output>
          <button type="button" aria-label={copy.next} disabled={!totalPages || page === totalPages} onClick={() => move(1)}>→</button>
        </div>
        <div className={styles.documentControls} role="group" aria-label={copy.zoom}>
          <button type="button" aria-label={copy.decrease} disabled={!totalPages || zoom === 1} onClick={() => setZoom((current) => clampDocumentZoom(current - .5))}>−</button>
          <output>{Math.round(zoom * 100)}%</output>
          <button type="button" aria-label={copy.increase} disabled={!totalPages || zoom === maximumDocumentZoom} onClick={() => setZoom((current) => clampDocumentZoom(current + .5))}>+</button>
        </div>
      </div>
    </div>
  );
}

export function DocumentPreview({ href, images, title, locale, className, fullscreen }: {
  href: string;
  images?: PreviewImages;
  title: string;
  locale: Locale;
  className?: string;
  fullscreen?: boolean;
}) {
  const copy = labels[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const opens = useRef(0);
  const heading = useId();
  const [preview, setPreview] = useState<number>();

  return (
    <>
      <a ref={trigger} href={href} hrefLang="ru" className={className} aria-haspopup="dialog" onClick={(event) => {
        if (!dialog.current?.showModal || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        dialog.current.showModal();
        setPreview(++opens.current);
      }}>{title}</a>
      <dialog ref={dialog} className={`${styles.lightbox} ${styles.documentDialog}${fullscreen ? ` ${previewStyles.fullscreen}` : ''}`} aria-labelledby={heading} onClose={(event) => {
        if (event.currentTarget.open) return;
        setPreview(undefined);
        trigger.current?.focus({ preventScroll: true });
      }} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        <div className={styles.documentFrame}>
          <div className={`${styles.lightboxBar} ${styles.documentHeader}`}>
            <p id={heading}>{title}</p>
            <button type="button" autoFocus aria-label={copy.close} onClick={() => dialog.current?.close()}>×</button>
          </div>
          {preview !== undefined && <DocumentPages key={preview} href={href} images={images} title={title} copy={copy} fullscreen={fullscreen} />}
          <div className={styles.documentFooter}><a href={href} target="_blank" rel="noreferrer" hrefLang="ru">{copy.original} ↗</a></div>
        </div>
      </dialog>
    </>
  );
}
