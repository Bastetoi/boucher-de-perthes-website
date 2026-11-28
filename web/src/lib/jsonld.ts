import { getEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { SITE, isoDay, type EventEntry } from './site';
import hero from '../assets/photos/partage.jpg';
import logo from '../assets/brand/logo-150px.jpg';

const abs = (src: string, site: URL) => new URL(src, site).href;

async function imageUrl(src: ImageMetadata, site: URL) {
  return abs((await getImage({ src, width: 1200, format: 'jpg' })).src, site);
}

/** La troupe elle-même (schema.org/TheaterGroup) : aide les moteurs à relier le site, le logo et les réseaux. */
export async function troupeLd(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TheaterGroup',
    '@id': abs('/#troupe', site),
    name: SITE.name,
    description: `Troupe de théâtre amateur à ${SITE.city}.`,
    url: site.href,
    logo: abs((await getImage({ src: logo, format: 'jpg' })).src, site),
    image: await imageUrl(hero, site),
    email: SITE.email,
    address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressCountry: 'FR' },
    sameAs: [SITE.instagram, SITE.facebook],
  };
}

/** Données structurées schema.org/TheaterEvent (affichage dans Google Événements). */
export async function theaterEventLd(events: EventEntry[], site: URL) {
  const troupe = { '@type': 'TheaterGroup', '@id': abs('/#troupe', site), name: SITE.name, url: site.href };
  return Promise.all(
    events.map(async (e) => {
      const show = await getEntry(e.data.show);
      const day = isoDay(e.data.date);
      const v = e.data.venue;
      return {
        '@context': 'https://schema.org',
        '@type': 'TheaterEvent',
        name: show.data.title,
        description: show.data.summary,
        url: abs(`/spectacles/${show.id}`, site),
        image: [await imageUrl(show.data.cover ?? hero, site)],
        startDate: e.data.time ? `${day}T${e.data.time}` : day,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        ...(show.data.author && { workPerformed: { '@type': 'CreativeWork', name: show.data.title, author: { '@type': 'Person', name: show.data.author } } }),
        ...(v && {
          location: {
            '@type': 'Place',
            name: v.name,
            address: { '@type': 'PostalAddress', ...(v.address && { streetAddress: v.address }), addressLocality: v.city ?? SITE.city, addressCountry: 'FR' },
          },
        }),
        performer: troupe,
        organizer: troupe,
        offers: { '@type': 'Offer', url: e.data.ticketUrl, availability: e.data.status === 'soldout' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock' },
      };
    }),
  );
}
