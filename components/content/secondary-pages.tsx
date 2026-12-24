import { publishedCards } from '@/content/offers';
import { Blocks } from '@/content/Blocks';
import { pageModel, readPricing, readContacts } from '@/content/read';
import { contactParts, contactText, type SiteContacts } from '@/content/contacts';
import type { EventPricing } from '@/lib/event-budget';
import { PageModel } from '@/content/layout';
import { coverFor, type Promotion } from '@/content/offer-data';
import { enquiryCopy } from '@/components/enquiry/enquiry-copy';
import {
  beachContent,
  contactsContent,
  documentsContent,
  documentGroups,
  eventsContent,
  faqContent,
  galleryContent,
  offerContent,
  offersContent,
} from '@/content/secondary';
import Image from 'next/image';
import type { ReactNode } from 'react';
import content from '@/data/content.json';
import { beachBookingCopy } from '@/components/beach/beach-booking-copy';
import { BeachBooking } from '@/components/beach/beach-booking';
import { CoverImage } from '@/components/cover-image';
import { PhotoCollection, StructuredData, hotelRef } from '@/components/structured-data';
import { EnquiryForm } from '@/components/enquiry/enquiry-form';
import { EventEnquiry } from '@/components/enquiry/event-enquiry';
import { EventCalculator, EventPlanProvider, VenueCapacity, VenueChoice } from '@/components/enquiry/event-calculator';
import { Hero } from '@/components/home/hero';
import { OfferCard } from '@/components/home/offer-card';
import landing from '@/components/home/landing.module.css';
import { localizedPath, type Locale } from '@/lib/locales';
import { secondaryText } from '@/lib/secondary-text';
import { enquiryPath } from '@/lib/integrations/enquiry';
import { site } from '@/lib/site';
import { helpEntries, offers, type ContentPage } from '@/lib/content-pages';
import { eventGallery, venues } from '@/lib/page-photos';
import { DocumentPreview } from './document-preview';
import { DiningMenu } from './dining-menu';
import { HotelPrivacyPolicy, hotelPrivacyPolicyPdf } from './hotel-privacy-policy';
import { PhotoGallery } from './photo-gallery';
import styles from './content.module.css';

type Localized = { locale: Locale; model: PageModel };
type LocalizedPage = Localized & { page: ContentPage };

const legalPage = 'pravovaya-informacziya';
const originalLanguage = { ru: '', en: ' (PDF in Russian)', de: ' (PDF auf Russisch)', zh: '（俄文 PDF）' };
function PageHeading({ page }: { page: Pick<ContentPage, 'title' | 'description'> }) {
  return (
    <div className={styles.intro}>
      <h1>{page.title}</h1>
      <p>{page.description}</p>
    </div>
  );
}

function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className={styles.intro}>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function GalleryPage({ page, locale, model }: LocalizedPage) {
  const t = secondaryText(locale);
  const { heading, hotel, spa } = galleryContent(model, locale, page);
  const albums = [
    { id: 'hotel', ...hotel },
    { id: 'spa', ...spa },
  ].filter((a) => model.visible(a.id) && a.photos.length > 0);
  const sections = Object.fromEntries(
    albums.map(({ id, title, photos }) => [
      id,
      <section key={id} id={id} className={styles.section} aria-labelledby={`album-${id}`}>
        <div className={styles.intro}>
          <h2 id={`album-${id}`}>{title}</h2>
        </div>
        <PhotoGallery locale={locale} photos={photos} />
      </section>,
    ])
  );
  return (
    <div className="container">
      {albums.length > 0 && (
        <PhotoCollection path={page.path} name={heading.title} locale={locale} photos={albums.flatMap(({ photos }) => photos)} />
      )}
      <Blocks
        model={model}
        locale={locale}
        sections={{
          ...sections,
          heading: (
            <header className={styles.section}>
              <PageHeading page={heading} />
              <nav className={styles.offerActions} aria-label={heading.title}>
                {albums.map(({ id, title }) => (
                  <a className={styles.textLink} key={id} href={`#${id}`}>
                    {title}
                  </a>
                ))}
                <a className={styles.textLink} href={localizedPath('/river-beach/#beach-gallery-title', locale)}>
                  {t('Пляж и бассейн')}
                </a>
                <a className={styles.textLink} href={localizedPath('/events/#event-gallery', locale)}>
                  {t('Банкеты и мероприятия')}
                </a>
              </nav>
            </header>
          ),
        }}
      />
    </div>
  );
}

function ProseEnding({ text, locale }: Pick<Localized, 'locale'> & { text: string }) {
  const fixedEnding = text.match(/(?:«__» +_+ +_+ +г\.,|_+ 年 _+ 月 _+ 日）|\(далее [–—] \S+\)\.)$/u);
  const ending = fixedEnding ?? text.match(locale === 'zh' ? /(?:\p{Script=Han}\p{P}*){4}$/u : /\S+ +\S+$/u);
  if (!ending?.index) return text;
  return (
    <>
      {text.slice(0, ending.index)}
      <span className={styles.proseEnding}>{ending[0]}</span>
    </>
  );
}

async function EventsPage({ locale, page, model, rates }: LocalizedPage & { rates?: EventPricing }) {
  const { hero, calculator, venues: venueCopy, request, gallery } = eventsContent(model, locale, page);
  const photos = gallery.photos.map(photo => ({
    ...photo, thumbnailPosition: eventGallery.find(source => source.src === photo.src)?.thumbnailPosition,
  }));
  const places = venueCopy.cards.map((card, index) => ({ ...card, id: venues[index].id }));
  const pricing = rates ?? (await readPricing());
  return (
    <EventPlanProvider
      key={
        rates &&
        [rates.initialGuests, rates.guestLimit, ...rates.formats.map((r) => r.key), ...rates.services.map((r) => r.key)].join(
          '|'
        )
      }
      locale={locale}
      pricing={pricing}
      labels={calculator}
      request={request}
      venueCopy={venueCopy}
      showVenues={model.visible('venues')}
      showRequest={model.visible('request')}
    >
      <Blocks
        model={model}
        locale={locale}
        sections={{
          hero: (
            <Hero
              className={styles.eventHero}
              centered
              eyebrow={hero.eyebrow}
              title={hero.title}
              image={hero.photo.src}
              imageAlt={hero.photo.alt}
              imagePosition="28% 42%"
              description={hero.description}
            >
              {model.visible('calculator') && (
                <a className="button button--light" href="#event-calculator">
                  {hero.button}
                </a>
              )}
            </Hero>
          ),
          calculator: <EventCalculator locale={locale} />,
          venues: (
            <section id="event-venues" className={`container ${styles.eventSection}`}>
              <StructuredData
                data={{
                  '@type': 'ItemList',
                  name: venueCopy.title,
                  itemListElement: places.map(({ id, title, photo, description }, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    item: {
                      '@type': 'EventVenue',
                      name: title,
                      description: description,
                      url: new URL(`${page.path}#venue-${id}`, site.url).href,
                      image: new URL(photo.src, site.url).href,
                      containedInPlace: hotelRef,
                    },
                  })),
                }}
              />
              <SectionHeading title={venueCopy.title} />
              <div className={styles.cards}>
                {places.map(({ id, photo, title, advantage, description }) => (
                  <article id={`venue-${id}`} key={id} className={`interactive-card ${styles.venueCard}`}>
                    <div className={styles.venueCover}>
                      <CoverImage
                        src={photo.src}
                        alt={photo.alt}
                        sizes="(max-width: 520px) 92vw, (max-width: 850px) 46vw, (min-width: 95rem) 27rem, 29vw"
                      />
                    </div>
                    <div className={styles.venueCopy}>
                      <h3>{title}</h3>
                      <ul role="list">
                        <li>
                          <VenueCapacity locale={locale} id={id} />
                        </li>
                        <li>{advantage}</li>
                      </ul>
                      <p>{description}</p>
                      {model.visible('calculator') && <VenueChoice id={id} />}
                    </div>
                  </article>
                ))}
              </div>
              <div className={styles.venueMenu}>
                <DiningMenu
                  items={venueCopy.banquetMenu}
                  id="banquet-menu"
                  title={venueCopy.menu}
                  locale={locale}
                />
                {model.visible('calculator') ? (
                  <a className="button" href="#event-calculator">{hero.button}</a>
                ) : model.visible('request') && (
                  <a className="button" href="#request">{venueCopy.button}</a>
                )}
              </div>
            </section>
          ),
          request: <EventEnquiry locale={locale} quote={model.visible('calculator')} content={request} />,
          gallery: photos.length > 0 && (
            <section id="event-gallery" className={`container ${styles.eventSection} ${styles.wideGallery}`}>
              <SectionHeading title={gallery.title} />
              <PhotoCollection path="/events/#event-gallery" name={gallery.title} locale={locale} photos={photos} />
              <PhotoGallery
                locale={locale}
                photos={photos}
                showCaptions={false}
                rail={{ label: gallery.title, sizes: '(max-width: 74rem) 92vw, 68rem' }}
              />
            </section>
          ),
        }}
      />
    </EventPlanProvider>
  );
}

async function BeachPage({ locale, model }: Localized) {
  const contacts = await readContacts(locale);
  const { hero, visit, gallery } = beachContent(model, locale);
  return (
    <Blocks
      model={model}
      locale={locale}
      sections={{
        hero: (
          <Hero
            className={styles.beachHero}
            eyebrow={hero.eyebrow}
            title={hero.title}
            image={hero.photo.src}
            imageAlt={hero.photo.alt}
            imagePosition="center 60%"
            description={hero.description}
          />
        ),
        visit: (
          <section className={`container ${styles.section} ${styles.beachVisit}`} aria-labelledby="beach-visit-title">
            <div className={styles.beachHeading}>
              <h2 className={landing.title} id="beach-visit-title">
                {visit.title}
              </h2>
              <p>
                {visit.description}{' '}
                <a className={styles.textLink} href={contacts.phoneHref}>
                  {contacts.phone}
                </a>
              </p>
              {model.live ? (
                <button className={`button ${styles.beachBooking}`} disabled>
                  {beachBookingCopy[locale].openMap}
                </button>
              ) : (
                <BeachBooking locale={locale} />
              )}
            </div>
            <div className={styles.priceGrid}>
              {visit.sessions.map(({ title, time, price, reservation }) => (
                <article key={title} className="interactive-card">
                  <p className={styles.beachHours}>{time}</p>
                  <h3>{title}</h3>
                  <p>{reservation}</p>
                  <p className={styles.beachRate}>
                    <strong className={styles.price}>{price}</strong> {visit.perGuest}
                  </p>
                </article>
              ))}
            </div>
            <p className={styles.beachRateNote}>
              <ProseEnding locale={locale} text={visit.note} />
            </p>
            <div id="pool-rules" className={styles.beachRules}>
              <h3>{visit.conditions}</h3>
              <ul>
                {visit.rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          </section>
        ),
        gallery: gallery.photos.length > 0 && (
          <section className={landing.section} aria-labelledby="beach-gallery-title">
            <div className={`container ${styles.wideGallery}`}>
              <div className={landing.sectionHeader}>
                <h2 className={landing.title} id="beach-gallery-title">
                  {gallery.title}
                </h2>
              </div>
              <PhotoCollection
                path="/river-beach/#beach-gallery-title"
                name={gallery.title}
                locale={locale}
                photos={gallery.photos}
              />
              <PhotoGallery
                locale={locale}
                photos={gallery.photos}
                rail={{ label: gallery.title, sizes: '(max-width: 74rem) 92vw, 68rem' }}
              />
            </div>
          </section>
        ),
      }}
    />
  );
}

async function OffersPage({ page, locale, model }: LocalizedPage) {
  const { heading, offers: copy } = offersContent(model, locale, page);
  const cards = await publishedCards(locale, false);
  return (
    <section className={`container ${styles.section}`}>
      <Blocks
        model={model}
        locale={locale}
        sections={{
          heading: <PageHeading page={heading} />,
          offers: (
            <div className={styles.featuredOffers}>
              {cards.map((offer) => (
                <OfferCard
                  key={offer.id}
                  href={offer.href}
                  offer={offer}
                  details={copy.details}
                  locale={locale}
                  sizes="(max-width: 520px) 92vw, 46vw"
                />
              ))}
            </div>
          ),
        }}
      />
    </section>
  );
}

type Details = {
  intro: string[];
  heading: string;
  items: { title: string; description?: string | null }[];
  booking: { title: string; paragraphs: string[] };
};

function OfferDetails({ details, locale }: { details: Details; locale: Locale }) {
  return (
    <section className={`container ${styles.section} ${styles.offerDetails}`} aria-labelledby="offer-details-heading">
      <div>
        <div className={styles.intro}>
          {details.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2 id="offer-details-heading">{details.heading}</h2>
        </div>
        {details.items.length > 0 && (
          <ul className={styles.offerDetailList} role="list">
            {details.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                {item.description && (
                  <p>
                    <ProseEnding text={item.description} locale={locale} />
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
      {details.booking.paragraphs.length > 0 && (
        <div className={styles.offerBooking}>
          <h3>{details.booking.title}</h3>
          {details.booking.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <ProseEnding text={paragraph} locale={locale} />
            </p>
          ))}
        </div>
      )}
    </section>
  );
}

const includesText = { ru: 'Что входит в предложение', en: 'What’s included', de: 'Im Angebot enthalten', zh: '套餐包含' };

export function PromotionPage({ doc, live = false }: { doc: Promotion; live?: boolean }) {
  const locale = doc.language;
  const model = new PageModel(doc.layout, live);
  const c = enquiryCopy[locale];
  const t = secondaryText(locale);
  const hero = model.section('hero', 'Обложка', { title: '', description: '', eyebrow: '', button: '' });
  const body = model.section('details', 'Описание', { intro: '', heading: '', bookingTitle: '', conditions: '' });
  const request = model.section('request', 'Заявка', { title: '', description: '' });
  const photo = coverFor(doc);
  const paragraphs = (value: string) =>
    value
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  return (
    <Blocks
      model={model}
      locale={locale}
      sections={{
        hero: (
          <Hero
            eyebrow={hero.eyebrow || doc.label}
            title={hero.title || doc.title}
            description={hero.description || doc.summary}
            image={photo.src}
            imageAlt={photo.alt}
          >
            {model.visible('request') && (
              <a className="button button--light" href="#request">
                {hero.button || t('Узнать подробности')}
              </a>
            )}
          </Hero>
        ),
        details:
          doc.items?.length || body.intro || body.conditions || body.heading ? (
            <OfferDetails
              locale={locale}
              details={{
                intro: paragraphs(body.intro),
                heading: body.heading || includesText[locale],
                items: doc.items || [],
                booking: { title: body.bookingTitle || t('Условия бронирования'), paragraphs: paragraphs(body.conditions) },
              }}
            />
          ) : null,
        request: (
          <EventEnquiry
            locale={locale}
            content={{ title: request.title || c.title, description: request.description || c.description }}
          />
        ),
      }}
    />
  );
}

function OfferPage({ offer, locale, model }: Localized & { offer: (typeof offers)[number] }) {
  const { hero, details, info, request } = offerContent(model, locale, offer);
  const cta = model.visible('request') && (
    <a className="button button--light" href="#request">
      {hero.button}
    </a>
  );
  return (
    <Blocks
      model={model}
      locale={locale}
      sections={{
        hero: (
          <Hero
            eyebrow={hero.eyebrow}
            title={hero.title}
            image={hero.photo.src}
            imageAlt={hero.photo.alt}
            imagePosition={'imagePosition' in offer ? offer.imagePosition : undefined}
            description={hero.description}
          >
            {cta}
          </Hero>
        ),
        details: details ? (
          <OfferDetails details={details} locale={locale} />
        ) : (
          info && (
            <section className={`container ${styles.section}`}>
              {info.poster && 'artwork' in offer && (
                <Image
                  {...offer.artwork}
                  {...info.poster}
                  sizes="(min-width: 76rem) 70rem, 92vw"
                  className={styles.offerArtwork}
                />
              )}
              <div className={styles.prose}>
                {info.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <ProseEnding text={paragraph} locale={locale} />
                  </p>
                ))}
                {'document' in offer && (
                  <div className={styles.offerActions}>
                    <DocumentPreview
                      className="button button--accent-outline"
                      href={offer.document}
                      title={info.program!}
                      locale={locale}
                    />
                    {info.poster && model.visible('request') && (
                      <a className="button" href="#request">
                        {hero.button}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </section>
          )
        ),
        request: <EventEnquiry locale={locale} content={request} />,
      }}
    />
  );
}

function ContactsPage({ page, locale, model, shared }: LocalizedPage & { shared: SiteContacts }) {
  const { heading, contacts, form } = contactsContent(model, locale, page, shared);
  const departments = [
    { title: contacts.departments[0], phone: shared.phone, call: shared.phoneHref },
    { title: contacts.departments[1], phone: shared.hotelPhone, call: shared.hotelPhoneHref },
    { title: contacts.departments[2], phone: shared.bathPhone, call: shared.bathPhoneHref },
  ];

  return (
    <section className={`container ${styles.section}`}>
      <div className={styles.contactGrid}>
        <Blocks
          model={model}
          locale={locale}
          sections={{
            heading: (
              <div style={{ gridColumn: '1 / -1' }}>
                <PageHeading page={heading} />
              </div>
            ),
            contacts: (
              <div>
                <h2>{contacts.city}</h2>
                <StructuredData
                  data={{
                    '@type': 'ContactPage',
                    name: heading.title,
                    url: new URL(page.path, site.url).href,
                    inLanguage: locale,
                    mainEntity: hotelRef,
                  }}
                />
                <p className={styles.lead}>{contacts.street}</p>
                <p>{contacts.directions}</p>
                <p>
                  <ProseEnding text={contacts.registration} locale={locale} />
                </p>
                <a className="button" href={shared.mapUrl}>
                  {contacts.button}
                </a>
                <dl className={styles.contacts}>
                  {departments.map(({ title, phone, call }, index) => (
                    <div key={index}>
                      <dt>{title}</dt>
                      <dd className={styles.contactPhone}>
                        {/* Metrica can mask numbers that appear as plain text in phone links. */}
                        <a href={call}>
                          <span>{phone}</span>
                        </a>
                      </dd>
                    </div>
                  ))}
                  <div>
                    <dt>{contacts.email}</dt>
                    <dd>
                      <a href={`mailto:${shared.complexEmail}`}>{shared.complexEmail}</a>
                      <a href={`mailto:${shared.email}`}>{shared.email}</a>
                    </dd>
                  </div>
                </dl>
              </div>
            ),
            form: (
              <section aria-labelledby="contact-message-title">
                <h2 id="contact-message-title" tabIndex={-1}>
                  {form.title}
                </h2>
                <EnquiryForm
                  enabled={Boolean(enquiryPath)}
                  complexEmail={shared.complexEmail}
                  eventPhoneHref={shared.eventPhoneHref}
                  kind="contact"
                  locale={locale}
                />
              </section>
            ),
          }}
        />
      </div>
    </section>
  );
}

async function DocumentsPage({ page, slug, locale, model }: LocalizedPage & { slug: keyof typeof content.pages }) {
  const contacts = await readContacts(locale);
  const { heading, paragraphs, groups, body, links, footer } = documentsContent(model, locale, page, slug);
  const source = content.pages[slug];
  const subheadings = new Set(source.headings);
  const documentUrls = [...new Set(source.links.map(({ url }) => url))].map((url) => '/riverside' + new URL(url).pathname);
  const sections: Record<string, ReactNode> = {
    heading: <PageHeading page={heading} />,
    links: links && (
      <ul className={styles.documents}>
        {helpEntries.map((entry, i) => (
          <li key={entry.slug}>
            <a href={localizedPath(`/help/${entry.slug}/`, locale)}>{links.labels[i]}</a>
          </li>
        ))}
        <li>
          <a href={localizedPath('/river-beach/#pool-rules', locale)}>{links.rules}</a>
        </li>
        <li>
          <a href={localizedPath(contacts.legalUrl, locale)}>{links.legal}</a>
        </li>
      </ul>
    ),
    footer: footer && (
      <p>
        <a className={styles.textLink} href={localizedPath(contacts.beachUrl, locale)}>
          {footer.beach}
        </a>{' '}
        ·{' '}
        <a className={styles.textLink} href={contacts.phoneHref}>
          {contacts.phone}
        </a>
      </p>
    ),
  };
  groups.forEach(({ name, labels, policy }, i) => {
    sections['documents-' + i] = (
      <section className={styles.prose}>
        <h2>{name}</h2>
        <ul className={styles.documents}>
          {labels.map((label, index) => {
            const href = documentUrls[documentGroups[i].start + index];
            return (
              <li key={href}>
                {href === hotelPrivacyPolicyPdf ? (
                  <HotelPrivacyPolicy title={label} locale={locale} policy={policy} />
                ) : (
                  <DocumentPreview href={href} title={label + originalLanguage[locale]} locale={locale} />
                )}
              </li>
            );
          })}
        </ul>
      </section>
    );
  });
  body.forEach(({ text }, index) => {
    sections['paragraph-' + index] = subheadings.has(paragraphs[index]) ? (
      <h2>{text}</h2>
    ) : (
      <p>
        <ContactProse text={contactText(text, contacts, locale)} locale={locale} />
      </p>
    );
  });
  return (
    <section className={`container ${styles.section}`}>
      <div className={body.length ? styles.prose : undefined}>
        <Blocks model={model} locale={locale} sections={sections} />
      </div>
    </section>
  );
}

function ContactProse({ text, locale }: { text: string; locale: Locale }) {
  return contactParts(text).map(({ part, href }, index, parts) => href ? (
    <a key={index} className={styles.textLink} href={href}>{part}</a>
  ) : index === parts.length - 1 ? <ProseEnding key={index} text={part} locale={locale} /> : part);
}

async function FaqPage({ page, locale, model }: LocalizedPage) {
  const contacts = await readContacts(locale);
  const { heading, items } = faqContent(model, locale, page);
  const visible = items.map(item => ({ ...item, answer: contactText(item.answer, contacts, locale) }));
  const sections: Record<string, ReactNode> = { heading: <PageHeading page={heading} /> };
  visible.forEach(({ id, question, answer }) => {
    sections[id] = (
      <details className={styles.details}>
        <summary>{question}</summary>
        <p><ContactProse text={answer} locale={locale} /></p>
      </details>
    );
  });
  return (
    <section className={`container ${styles.section}`}>
      <Blocks model={model} locale={locale} sections={sections} />
      {visible.length > 0 && (
        <StructuredData
          data={{
            '@type': 'FAQPage',
            mainEntity: visible.map(({ question, answer }) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          }}
        />
      )}
    </section>
  );
}

export async function SecondaryPage({
  page,
  slug,
  locale = 'ru',
  live,
  rates,
  sharedContacts,
}: {
  page: ContentPage;
  slug: string[];
  locale?: Locale;
  live?: PageModel;
  rates?: EventPricing;
  sharedContacts?: SiteContacts;
}) {
  const model = live ?? (await pageModel(page.path, locale));
  const props = { page, model, locale };
  const primary = slug[0];
  switch (primary) {
    case 'gallery':
      return <GalleryPage {...props} />;
    case 'events':
      return <EventsPage {...props} rates={rates} />;
    case 'river-beach':
      return <BeachPage {...props} />;
    case 'akczii':
      return <OffersPage {...props} />;
    case 'contacts':
      return <ContactsPage {...props} shared={sharedContacts ?? await readContacts(locale)} />;
    case 'faq':
      return <FaqPage {...props} />;
    case legalPage:
      return <DocumentsPage {...props} slug={legalPage} />;
    case 'help':
      return <DocumentsPage {...props} slug={helpEntries.find((entry) => entry.slug === slug[1])?.slug ?? 'help'} />;
    default: {
      const offer = offers.find(({ slug: entry }) => entry === primary);
      return offer ? <OfferPage {...props} offer={offer} /> : null;
    }
  }
}
