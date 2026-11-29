/**
 * PROJECT PHOTOGRAPHY AND FILM, KEYED BY PROJECT SLUG.
 *
 * These are LKMD's own photographs of their own work — drone stills, drone
 * film and site photography supplied November 2026 — conformed to the same
 * house spec as everything else in `public/`: stills at 1800 px on the long
 * edge, films at 1600x900 / 25 fps / silent.
 *
 * WHY THIS LIVES HERE AND NOT IN THE DATABASE
 * `lib/db.ts` reads projects from Supabase and falls back to `lib/site.ts`
 * when the database is unreachable, and that fallback is load bearing. A
 * gallery column would exist on one path and not the other, so a paused
 * database would silently empty every gallery. Keying the media off the slug
 * in the codebase means both paths render identically, and a gallery can
 * never point at a file that is not in `public/`.
 *
 * A project with no entry here simply renders without a gallery or film,
 * exactly as all seven did before.
 */

export type GalleryImage = {
  src: string;
  alt: string;
  /** Portrait plates are given their own tile so they are never cropped to a letterbox. */
  portrait?: boolean;
};

export type ProjectMedia = {
  /** Full-size plate behind the project page title. */
  hero: string;
  /**
   * The same picture at card size, for the projects index and the home page
   * selection. Those cards render about 400 px wide, so sending the 1800 px
   * hero to them wastes roughly 350 KB per card for pixels nobody sees.
   */
  card: string;
  film?: { src: string; poster: string; caption: string };
  gallery: GalleryImage[];
};

export const projectMedia: Record<string, ProjectMedia> = {
  'athlone-girls-high-school-johannesburg': {
    hero: '/projects/athlone-girls-high-school-johannesburg/hero.jpg',
    card: '/projects/athlone-girls-high-school-johannesburg/card.jpg',
    film: {
      src: '/video/proj-athlone-girls.mp4',
      poster: '/posters/proj-athlone-girls.jpg',
      caption:
        'Aerial film of Athlone Girls High School, rising from the entrance '
        + 'to the full campus.',
    },
    gallery: [
      {
        src: '/projects/athlone-girls-high-school-johannesburg/01.jpg',
        alt: 'Overhead view of the school’s tiled roofs around the planted '
          + 'central quadrangle.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/02.jpg',
        alt: 'Aerial view of Athlone Girls High School showing the classroom '
          + 'wings, sports courts and playing field, with jacarandas in '
          + 'flower.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/03.jpg',
        alt: 'Aerial view of the school and its tennis courts among the '
          + 'surrounding suburb.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/04.jpg',
        alt: 'The school grounds from above, with the playing field, courts '
          + 'and jacarandas in flower.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/05.jpg',
        alt: 'Aerial view of the campus, its classroom wings set among '
          + 'mature trees and neighbouring houses.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/06.jpg',
        alt: 'Overhead view of the quadrangle enclosed by the school’s '
          + 'pitched tile roofs.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/07.jpg',
        alt: 'A two-storey classroom block with its steel windows, seen '
          + 'across the courts.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/08.jpg',
        alt: 'Face brick elevation with the louvred roof cupola above the '
          + 'tiled roof.',
        portrait: true,
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/09.jpg',
        alt: 'The courtyard looking along the arched colonnades that enclose '
          + 'it on all sides.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/10.jpg',
        alt: 'The arcade running alongside the classrooms, with brick piers '
          + 'and a tiled floor.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/11.jpg',
        alt: 'A covered walkway between classroom blocks leading to an '
          + 'entrance.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/12.jpg',
        alt: 'Refurbished washroom with new basins, mixers, mirrors and '
          + 'tiling against the retained face brick.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/13.jpg',
        alt: 'A path alongside the classroom windows, with the covered '
          + 'walkway beyond.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/14.jpg',
        alt: 'The quadrangle at ground level, showing the face brick arcade, '
          + 'the roof cupola and the planted courtyard.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/15.jpg',
        alt: 'The covered walkway running beside the quadrangle, with brick '
          + 'piers, arched openings and a quarry tile floor.',
        portrait: true,
      },
    ],
  },

  'saps-ennerdale-police-station-ennerdale': {
    hero: '/projects/saps-ennerdale-police-station-ennerdale/hero.jpg',
    card: '/projects/saps-ennerdale-police-station-ennerdale/card.jpg',
    film: {
      src: '/video/proj-saps-ennerdale.mp4',
      poster: '/posters/proj-saps-ennerdale.jpg',
      caption:
        'Aerial film of the South African Police Service station at Ennerdale '
        + 'during construction.',
    },
    gallery: [
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/01.jpg',
        alt: 'Aerial view of the Ennerdale police station site, showing the '
          + 'completed roofs, the surfaced yard and the site boundary.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/02.jpg',
        alt: 'Overhead view of the station buildings, the paved yard and the '
          + 'steel shade structures along the boundary.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/03.jpg',
        alt: 'A completed U-shaped block in face brick under a new sheeted '
          + 'roof, enclosing an unsurfaced courtyard.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/04.jpg',
        alt: 'The main station buildings from above, showing the hipped '
          + 'roofs, internal courtyard and vehicle bays.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/05.jpg',
        alt: 'Structural steel shade frames erected on site ahead of '
          + 'sheeting.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/06.jpg',
        alt: 'Aerial view over the completed roofs and the surfaced yard of '
          + 'the station.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/07.jpg',
        alt: 'The long single-storey block from the air, with the township '
          + 'beyond the boundary.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/08.jpg',
        alt: 'The station block and its surfaced yard, seen from above '
          + 'within the perimeter fence.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/09.jpg',
        alt: 'The station buildings arranged around the yard, seen from the '
          + 'air.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/10.jpg',
        alt: 'Looking along the side elevation towards the glazed entrance '
          + 'under its steel canopy.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/11.jpg',
        alt: 'The glazed entrance beneath its steel canopy, seen from the '
          + 'forecourt.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/12.jpg',
        alt: 'A finished internal corridor with a suspended ceiling and '
          + 'full-height glazing to one side.',
        portrait: true,
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/13.jpg',
        alt: 'The face brick side elevation, with the perimeter fence '
          + 'beyond.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/14.jpg',
        alt: 'Completed internal walkway with a glazed screen and face brick '
          + 'dado.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/15.jpg',
        alt: 'The entrance canopy and glazed screen seen across the new '
          + 'forecourt paving.',
      },
    ],
  },

  /*
   * Veritas Warehouse. Unlike the two school projects, this set is of a
   * building going up rather than one finished: roof sheeting over half the
   * span with the portal frame still open over the rest, and interiors with
   * the trusses exposed. The gallery is ordered to read that way — the whole
   * building from the air, then its elevation, then inside.
   *
   * Three plates are cropped rather than used whole. Neighbouring businesses
   * on the industrial estate carry legible signage in the wider frames, and
   * the brief forbids another company's name appearing anywhere on this site,
   * so 01, 04 and the hero are cut to leave only distant roofs.
   */
  'veritas-warehouse-nelspruit': {
    hero: '/projects/veritas-warehouse-nelspruit/hero.jpg',
    card: '/projects/veritas-warehouse-nelspruit/card.jpg',
    film: {
      src: '/video/proj-veritas-warehouse.mp4',
      poster: '/posters/proj-veritas-warehouse.jpg',
      caption:
        'Film from inside the warehouse, moving across the open roof steel '
        + 'above the cast floors.',
    },
    gallery: [
      {
        src: '/projects/veritas-warehouse-nelspruit/01.jpg',
        alt: 'The warehouse from directly above, with roof sheeting laid '
          + 'over part of the span and the bare steel frame still open over '
          + 'the rest.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/02.jpg',
        alt: 'The warehouse from the air, roof sheeting laid over part of '
          + 'the span with the steel frame still open alongside.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/03.jpg',
        alt: 'The roof steel carried over the concrete wall, with an '
          + 'excavator working at the base.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/04.jpg',
        alt: 'The end elevation of the warehouse, its openings formed and '
          + 'the roof steel in place above, with the site compound '
          + 'alongside.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/05.jpg',
        alt: 'The corner of the concrete block with the roof steel above and '
          + 'the team working below.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/06.jpg',
        alt: 'Looking up at the lattice roof trusses spanning the warehouse '
          + 'before the sheeting was laid.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/07.jpg',
        alt: 'Scaffold standing against the concrete walls inside the '
          + 'warehouse, under the open roof steel.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/08.jpg',
        alt: 'The full width of the interior, with the roof steel overhead '
          + 'and the mezzanine floor cast.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/09.jpg',
        alt: 'The building’s elevation with the roof steel in place above '
          + 'the cast floors.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/10.jpg',
        alt: 'The sheeted roof over the warehouse, with scaffold standing '
          + 'against the wall and the open steel bay alongside.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/11.jpg',
        alt: 'The warehouse seen from above within the surrounding '
          + 'industrial area.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/12.jpg',
        alt: 'The site in its wider setting, with the highway running past.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/13.jpg',
        alt: 'Ground level inside the warehouse, looking along the line of '
          + 'columns to the mezzanine above.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/14.jpg',
        alt: 'The roof trusses carried over the two-level structure inside '
          + 'the building.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/15.jpg',
        alt: 'A cast concrete stair flight inside the building, seen from '
          + 'the landing above.',
      },
    ],
  },

  /*
   * Westonaria Borwa. Published as "Mega City Housing - Randfontein" until
   * 29 November 2026, which is what the brief calls it in all four places it
   * appears. The media LKMD supplied for it is labelled WESTERN MEGA-RDP-SITE,
   * and the Randfontein scheme of that name is a different, abandoned
   * development — so the page was carrying the wrong name and, with it,
   * somebody else's failure. Renamed on the client's instruction; the exact
   * scheme and phase are still to be confirmed with LKMD.
   *
   * This is a live site, not a finished one: the drone
   * stills are dated 24 October 2026 and the ground photography 16 April
   * 2025, and what they show is earthworks, platform, foundations and surface
   * beds — civils rather than housing. The alt text says what is in the
   * frame and nothing about what LKMD's contract covers, because that has not
   * been confirmed.
   */
  'westonaria-borwa-westonaria': {
    hero: '/projects/westonaria-borwa-westonaria/hero.jpg',
    card: '/projects/westonaria-borwa-westonaria/card.jpg',
    film: {
      src: '/video/proj-westonaria-borwa.mp4',
      poster: '/posters/proj-westonaria-borwa.jpg',
      caption:
        'Aerial film along the reinforced foundations laid out across the site.',
    },
    gallery: [
      {
        src: '/projects/westonaria-borwa-westonaria/01.jpg',
        alt: 'The site from the air, foundations and platforms set out '
          + 'beside the existing township.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/02.jpg',
        alt: 'Cast foundations and strip footings set out across the '
          + 'prepared platform, seen from the air.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/03.jpg',
        alt: 'Foundations and cast platforms laid out across the cleared '
          + 'site.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/04.jpg',
        alt: 'A large reinforcement raft being fixed, with the team working '
          + 'across it and the neighbouring township beyond.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/05.jpg',
        alt: 'A roller and a backhoe working the platform, with the township '
          + 'beyond.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/06.jpg',
        alt: 'The team laying damp-proof sheeting and reinforcement over the '
          + 'foundation bays.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/07.jpg',
        alt: 'Excavated foundation trenches set out in a grid, ready for '
          + 'reinforcement.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/08.jpg',
        alt: 'A backhoe working alongside the team as reinforcement is '
          + 'placed.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/09.jpg',
        alt: 'Foundation bays lined with damp-proof membrane and '
          + 'reinforcement, ready for concrete.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/10.jpg',
        alt: 'A long run of reinforced foundation bays laid out across the '
          + 'site.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/11.jpg',
        alt: 'Cast surface beds on the prepared platform, with the open veld '
          + 'beyond.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/12.jpg',
        alt: 'Cast surface beds on the prepared ground, with the open veld '
          + 'beyond.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/13.jpg',
        alt: 'Foundations and a cast slab beside the existing houses.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/14.jpg',
        alt: 'A roller compacting fill across the building platform.',
      },
      {
        src: '/projects/westonaria-borwa-westonaria/15.jpg',
        alt: 'Damp-proof sheeting being laid over the foundation '
          + 'reinforcement.',
      },
    ],
  },
};

export function getProjectMedia(slug: string): ProjectMedia | undefined {
  return projectMedia[slug];
}

/**
 * The stock plates that have an 800 px twin in `/lkmd/cards/`.
 *
 * Project cards render about 400 px wide, so the 1800 px originals cost a
 * visitor roughly 1.1 MB of pixels they never see — and on a phone the grid
 * is one column, so every card loads. The named list is deliberate: a
 * project's picture can come from Supabase, and rewriting an arbitrary path
 * into `/cards/` would turn an unknown image into a 404 rather than a
 * smaller file.
 */
const PLATES_WITH_CARDS = new Set([
  'bokeh', 'children', 'clinic-team', 'community',
  'community-workshop', 'concrete', 'crane-sunset', 'development-handover',
  'development-mixeduse', 'drawings', 'drawings-night', 'engineer-orange',
  'engineer-span', 'engineer-white', 'engineers-laptop', 'handshake',
  'helmet', 'highrise', 'hivis', 'refurb-facade',
  'refurb-interior', 'road-surfacing', 'roadworks-verge', 'scaffold-crew',
  'site-team', 'skybridge', 'switchboard', 'team-lineup',
  'tower', 'turbines',
]);

/**
 * A srcset for a full-bleed hero plate.
 *
 * The hero is 1800 px wide and around half a megabyte. On a phone it fills a
 * 390 px screen, so almost all of that is pixels nobody sees — and unlike the
 * gallery it loads on every single page view, before anything else. Each
 * project hero already has an 800 px twin at card.jpg, and the stock plates
 * have theirs under /lkmd/cards/.
 *
 * Returns undefined when no twin is known, which leaves the plain src alone
 * rather than inventing a path that would 404.
 */
export function heroSrcSet(src: string): string | undefined {
  const project = /^(\/projects\/[a-z0-9-]+\/)hero\.jpg$/.exec(src);
  if (project) return `${project[1]}card.jpg 800w, ${src} 1800w`;

  const plate = /^\/lkmd\/([a-z0-9-]+)\.jpg$/.exec(src);
  if (plate && PLATES_WITH_CARDS.has(plate[1])) {
    return `/lkmd/cards/${plate[1]}.jpg 800w, ${src} 1800w`;
  }
  return undefined;
}

/**
 * A srcset for a stock plate shown in a card or tile.
 *
 * Every plate in /lkmd/ now has an 800 px twin. The named set is still the
 * guard rather than a blind path rewrite: a project's picture can come from
 * Supabase, and an unknown name rewritten into /cards/ would be a 404 instead
 * of a smaller file.
 */
export function plateSrcSet(src: string): string | undefined {
  const m = /^\/lkmd\/([a-z0-9-]+)\.jpg$/.exec(src);
  if (!m || !PLATES_WITH_CARDS.has(m[1])) return undefined;
  return `/lkmd/cards/${m[1]}.jpg 800w, ${src} 1800w`;
}

/** The card-sized twin of a plate, or the plate itself if it has none. */
export function cardVariant(src: string): string {
  const m = /^\/lkmd\/([a-z0-9-]+)\.jpg$/.exec(src);
  return m && PLATES_WITH_CARDS.has(m[1]) ? `/lkmd/cards/${m[1]}.jpg` : src;
}
