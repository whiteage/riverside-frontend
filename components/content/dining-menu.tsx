import type { Dish } from '@/content/lists';
import type { Locale } from '@/lib/locales';
import { shellText } from '@/lib/site-shell-copy';
import { DiningDialog } from './dining-dialog';
import styles from './dining-menu.module.css';

export function DiningMenu({ items, title, locale, id }: {
  items: Dish[]; title: string; locale: Locale; id: string;
}) {
  if (!items.length || !title.trim()) return null;
  const prices = new Intl.NumberFormat(locale, {
    style: 'currency', currency: 'RUB', currencyDisplay: 'narrowSymbol', minimumFractionDigits: 0,
  });
  const groups: { name: string; dishes: Dish[] }[] = [];
  for (const dish of items) {
    const group = groups.at(-1);
    if (group?.name === dish.category) group.dishes.push(dish);
    else groups.push({ name: dish.category, dishes: [dish] });
  }
  return (
    <DiningDialog id={id} title={title} closeLabel={shellText[locale].closeMenu}>
      {groups.map(({ name, dishes }, index) => (
        <details className={styles.group} key={dishes[0].id} open={!index}
          lang={/[а-яё]/i.test(name) ? 'ru' : locale}>
          <summary>{name}</summary>
          <ul role="list">
            {dishes.map(({ id, title, note, portion, price }) => (
              <li key={id}>
                <div>
                  <strong>{title}</strong>
                  {price.trim() && Number.isFinite(Number(price.replace(',', '.'))) && (
                    <b>{prices.format(Number(price.replace(',', '.')))}</b>
                  )}
                </div>
                <span>{portion}</span>
                {note && <span>{note}</span>}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </DiningDialog>
  );
}
