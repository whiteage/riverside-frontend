export const bathWebsite = 'https://suvorovskaya-banya.ru/';

// Keep the original label keys to read saved pages that predate editable tag links.
export const activityTags = [
  { rooms: '/hotel/#rooms', spa: '/hotel/#hotel-spa' },
  { steam: `${bathWebsite}about`, privateBaths: `${bathWebsite}nomernye-bani` },
  { weddings: '/svadebnyj-paket/', anniversaries: '/events/#event-venues' },
  { pool: '/river-beach/#beach-visit-title', cafe: '/hotel/#hotel-summer-cafe' },
] as const;
