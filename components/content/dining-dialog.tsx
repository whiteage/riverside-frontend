'use client';

import { useRef, type ReactNode } from 'react';
import styles from './dining-menu.module.css';

type Props = {
  id: string;
  title: string;
  closeLabel: string;
  children: ReactNode;
};

export function DiningDialog({ id, title, closeLabel, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogId = id + '-dialog';

  // Native commands work before hydration. Older browsers use the click handlers.
  const command = (action: 'show-modal' | 'close') => ({
    commandfor: dialogId,
    command: action,
    onClick(event: React.MouseEvent<HTMLButtonElement>) {
      if ('commandForElement' in event.currentTarget) return;
      if (action === 'show-modal') dialog.current?.showModal();
      else dialog.current?.close();
    },
  });

  return (
    <>
      <button id={id} type="button" className={`button button--accent-outline ${styles.trigger}`}
        aria-haspopup="dialog" aria-controls={dialogId} {...command('show-modal')}>
        {title}
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <rect x="4" y="2.5" width="16" height="19" rx="2.5" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      </button>
      <dialog ref={dialog} id={dialogId} className={styles.dialog} aria-labelledby={id + '-title'} closedby="any"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
        <div className={styles.panel}>
          <div className={styles.heading}>
            <h2 id={id + '-title'}>{title}</h2>
            <button type="button" aria-label={closeLabel} {...command('close')}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className={styles.menu} role="region" aria-labelledby={id + '-title'} tabIndex={0}>
            {children}
          </div>
        </div>
      </dialog>
    </>
  );
}
