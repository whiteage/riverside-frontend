import { defaultPricing } from '@/lib/event-budget';
import type { Locale } from '@/lib/locales';
import { menuContacts } from './contacts';
import type { Directions } from './directions';
import { PageModel } from './layout';
import { menuDefaults } from './menu';

// Keep the page components compatible with the main website. Data is bundled at build time.
export async function pageModel(_path: string, _locale: Locale) { return new PageModel(); }
export async function readDirections(): Promise<Directions> { return {}; }
export async function readPricing() { return defaultPricing; }
export async function readContacts(locale: Locale) { return menuContacts(undefined, locale); }
export async function readMenu(locale: Locale) { return menuDefaults(locale); }
