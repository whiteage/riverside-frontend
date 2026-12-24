import { useSyncExternalStore } from 'react';

const storageKey = 'riverside-analytics';
const changeEvent = 'riverside:analytics-choice';
export type AnalyticsChoice = 'allow' | 'deny';
let sessionChoice: AnalyticsChoice | null = null;

function readChoice(): AnalyticsChoice | null {
  if (sessionChoice) return sessionChoice;
  try {
    const value = localStorage.getItem(storageKey);
    // Earlier opt-ins covered the site's counter only.
    return value === 'allow-travelline' ? 'allow' : value === 'deny' ? 'deny' : null;
  } catch {
    return null;
  }
}

function subscribe(notify: () => void) {
  function storageChanged(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) {
      sessionChoice = null;
      notify();
    }
  }
  window.addEventListener(changeEvent, notify);
  window.addEventListener('storage', storageChanged);
  window.addEventListener('pageshow', notify);
  return () => {
    window.removeEventListener(changeEvent, notify);
    window.removeEventListener('storage', storageChanged);
    window.removeEventListener('pageshow', notify);
  };
}

export function useAnalyticsChoice() {
  return useSyncExternalStore(subscribe, readChoice, () => null);
}

export function saveAnalyticsChoice(value: AnalyticsChoice) {
  try {
    localStorage.setItem(storageKey, value === 'allow' ? 'allow-travelline' : 'deny');
    sessionChoice = null;
  } catch {
    sessionChoice = value;
  }
  window.dispatchEvent(new Event(changeEvent));
}
