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
  /** What is in the frame, for a reader who cannot see it. */
  alt: string;
  /**
   * What is happening in it — the stage of the work, the method, why it was
   * done that way. A layman cannot read that off a photograph of steel and
   * orange ground, and it is where the expertise shows.
   */
  caption?: string;
  /** Portrait plates are given their own tile so they are never cropped to a letterbox. */
  portrait?: boolean;
};

export type ProjectMedia = {
  /**
   * The heading above the gallery. "Photographs" where a project has no
   * better word for what the set actually shows.
   */
  galleryHeading?: string;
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
        caption: 'The refurbished classroom wings enclose the original '
          + 'quadrangle on all four sides.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/02.jpg',
        alt: 'Aerial view of Athlone Girls High School showing the classroom '
          + 'wings, sports courts and playing field, with jacarandas in '
          + 'flower.',
        caption: 'The full campus: classroom wings, sports courts and the '
          + 'playing field.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/03.jpg',
        alt: 'Aerial view of the school and its tennis courts among the '
          + 'surrounding suburb.',
        caption: 'The school sits inside an established suburb, which shaped '
          + 'site access throughout.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/04.jpg',
        alt: 'The school grounds from above, with the playing field, courts '
          + 'and jacarandas in flower.',
        caption: 'New sports facilities were laid out alongside the existing '
          + 'playing field.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/05.jpg',
        alt: 'Aerial view of the campus, its classroom wings set among '
          + 'mature trees and neighbouring houses.',
        caption: 'Mature trees across the site were retained, and the works '
          + 'sequenced around them.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/06.jpg',
        alt: 'Overhead view of the quadrangle enclosed by the school’s '
          + 'pitched tile roofs.',
        caption: 'The existing pitched tile roofs were retained and made good '
          + 'rather than replaced.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/07.jpg',
        alt: 'A two-storey classroom block with its steel windows, seen '
          + 'across the courts.',
        caption: 'A refurbished classroom block, its steel windows overhauled.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/08.jpg',
        alt: 'Face brick elevation with the louvred roof cupola above the '
          + 'tiled roof.',
        caption: 'The louvred roof cupola above the tiled roof, repaired as '
          + 'part of the refurbishment.',
        portrait: true,
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/09.jpg',
        alt: 'The courtyard looking along the arched colonnades that enclose '
          + 'it on all sides.',
        caption: 'The arcaded colonnades that enclose the courtyard on all '
          + 'sides.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/10.jpg',
        alt: 'The arcade running alongside the classrooms, with brick piers '
          + 'and a tiled floor.',
        caption: 'New quarry tile flooring laid through the arcade.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/11.jpg',
        alt: 'A covered walkway between classroom blocks leading to an '
          + 'entrance.',
        caption: 'Covered walkways link the classroom blocks to the '
          + 'administration entrance.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/12.jpg',
        alt: 'Refurbished washroom with new basins, mixers, mirrors and '
          + 'tiling against the retained face brick.',
        caption: 'New basins, mixers, mirrors and tiling, set against the '
          + 'retained face brick.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/13.jpg',
        alt: 'A path alongside the classroom windows, with the covered '
          + 'walkway beyond.',
        caption: 'Reinstated paving along the classroom elevation.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/14.jpg',
        alt: 'The quadrangle at ground level, showing the face brick arcade, '
          + 'the roof cupola and the planted courtyard.',
        caption: 'The finished quadrangle, handed back to the school in 2024.',
      },
      {
        src: '/projects/athlone-girls-high-school-johannesburg/15.jpg',
        alt: 'The covered walkway running beside the quadrangle, with brick '
          + 'piers, arched openings and a quarry tile floor.',
        caption: 'Brick piers, arched openings and a quarry tile floor along '
          + 'the quadrangle walk.',
        portrait: true,
      },
    ],
  },

  'saps-ennerdale-police-station-ennerdale': {
    galleryHeading: 'Construction and completed works',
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
        caption: 'The completed station: new roofs, surfaced yard and secured '
          + 'boundary.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/02.jpg',
        alt: 'Overhead view of the station buildings, the paved yard and the '
          + 'steel shade structures along the boundary.',
        caption: 'Steel shade structures line the vehicle yard.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/03.jpg',
        alt: 'A completed U-shaped block in face brick under a new sheeted '
          + 'roof, enclosing an unsurfaced courtyard.',
        caption: 'A completed block in face brick, enclosing the internal '
          + 'courtyard.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/04.jpg',
        alt: 'The main station buildings from above, showing the hipped '
          + 'roofs, internal courtyard and vehicle bays.',
        caption: 'Hipped roofs over the main station buildings, with vehicle '
          + 'bays to the rear.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/05.jpg',
        alt: 'Structural steel shade frames erected on site ahead of '
          + 'sheeting.',
        caption: 'Shade frames erected and ready for sheeting.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/06.jpg',
        alt: 'Aerial view over the completed roofs and the surfaced yard of '
          + 'the station.',
        caption: 'Surfacing complete across the working yard.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/07.jpg',
        alt: 'The long single-storey block from the air, with the township '
          + 'beyond the boundary.',
        caption: 'The station stands directly alongside the community it '
          + 'serves.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/08.jpg',
        alt: 'The station block and its surfaced yard, seen from above '
          + 'within the perimeter fence.',
        caption: 'The perimeter fence encloses the full working yard.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/09.jpg',
        alt: 'The station buildings arranged around the yard, seen from the '
          + 'air.',
        caption: 'The buildings are arranged around a central yard for vehicle '
          + 'movement.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/10.jpg',
        alt: 'Looking along the side elevation towards the glazed entrance '
          + 'under its steel canopy.',
        caption: 'The approach to the public entrance, under its steel canopy.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/11.jpg',
        alt: 'The glazed entrance beneath its steel canopy, seen from the '
          + 'forecourt.',
        caption: 'The glazed community service centre entrance, finished and '
          + 'handed over.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/12.jpg',
        alt: 'A finished internal corridor with a suspended ceiling and '
          + 'full-height glazing to one side.',
        caption: 'A finished internal corridor, with suspended ceiling and '
          + 'full-height glazing.',
        portrait: true,
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/13.jpg',
        alt: 'The face brick side elevation, with the perimeter fence '
          + 'beyond.',
        caption: 'Face brick throughout, chosen to keep maintenance low.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/14.jpg',
        alt: 'Completed internal walkway with a glazed screen and face brick '
          + 'dado.',
        caption: 'Completed internal walkway with a glazed screen and face '
          + 'brick dado.',
      },
      {
        src: '/projects/saps-ennerdale-police-station-ennerdale/15.jpg',
        alt: 'The entrance canopy and glazed screen seen across the new '
          + 'forecourt paving.',
        caption: 'New forecourt paving laid up to the entrance.',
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
    galleryHeading: 'Warehouse construction',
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
        caption: 'Roof sheeting laid over half the span, with the portal frame '
          + 'still open over the rest.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/02.jpg',
        alt: 'The warehouse from the air, roof sheeting laid over part of '
          + 'the span with the steel frame still open alongside.',
        caption: 'Sheeting progresses bay by bay across the frame.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/03.jpg',
        alt: 'The roof steel carried over the concrete wall, with an '
          + 'excavator working at the base.',
        caption: 'Roof steel carried over the completed wall while earthworks '
          + 'continue below.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/04.jpg',
        alt: 'The end elevation of the warehouse, its openings formed and '
          + 'the roof steel in place above, with the site compound '
          + 'alongside.',
        caption: 'The end elevation, its openings formed and the roof steel in '
          + 'place above.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/05.jpg',
        alt: 'The corner of the concrete block with the roof steel above and '
          + 'the team working below.',
        caption: 'The office block at the corner of the warehouse, with the '
          + 'team working below.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/06.jpg',
        alt: 'Looking up at the lattice roof trusses spanning the warehouse '
          + 'before the sheeting was laid.',
        caption: 'Lattice roof trusses spanning the full width, before the '
          + 'sheeting went on.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/07.jpg',
        alt: 'Scaffold standing against the concrete walls inside the '
          + 'warehouse, under the open roof steel.',
        caption: 'Scaffold standing against the concrete walls, under the open '
          + 'roof steel.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/08.jpg',
        alt: 'The full width of the interior, with the roof steel overhead '
          + 'and the mezzanine floor cast.',
        caption: 'The mezzanine floor cast, with the roof steel overhead.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/09.jpg',
        alt: 'The building’s elevation with the roof steel in place above '
          + 'the cast floors.',
        caption: 'Roof steel in place above the cast floors.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/10.jpg',
        alt: 'The sheeted roof over the warehouse, with scaffold standing '
          + 'against the wall and the open steel bay alongside.',
        caption: 'The sheeted roof, with one bay still open to the frame.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/11.jpg',
        alt: 'The warehouse seen from above within the surrounding '
          + 'industrial area.',
        caption: 'The warehouse in its industrial setting.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/12.jpg',
        alt: 'The site in its wider setting, with the highway running past.',
        caption: 'The site sits on the main route through the industrial area.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/13.jpg',
        alt: 'Ground level inside the warehouse, looking along the line of '
          + 'columns to the mezzanine above.',
        caption: 'The line of columns carrying the mezzanine above.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/14.jpg',
        alt: 'The roof trusses carried over the two-level structure inside '
          + 'the building.',
        caption: 'Roof trusses carried over the two-level internal structure.',
      },
      {
        src: '/projects/veritas-warehouse-nelspruit/15.jpg',
        alt: 'A cast concrete stair flight inside the building, seen from '
          + 'the landing above.',
        caption: 'A cast in-situ concrete stair flight, seen from the landing '
          + 'above.',
      },
    ],
  },

  /*
   * Western Mega Project – Top Structures. Published as "Mega City Housing -
   * Randfontein" until 29 November 2026, which is what the brief calls it in
   * all four places it appears — but the media LKMD supplied is labelled
   * WESTERN MEGA-RDP-SITE and the Randfontein scheme of that name is a
   * different, abandoned development, so the page was carrying somebody
   * else's failure. It ran as "Westonaria Borwa" while LKMD were asked, and
   * Shola gave the real name on 7 December 2026.
   *
   * This is a live site, not a finished one: the drone
   * stills are dated 24 October 2026 and the ground photography 16 April
   * 2025, and what they show is earthworks, platform, foundations and surface
   * beds. The alt text says what is in the frame and nothing about what
   * LKMD's contract covers; the summary line speaks to the contract.
   */
  'western-mega-project-top-structures-westonaria': {
    galleryHeading: 'Platform and foundation works',
    hero: '/projects/western-mega-project-top-structures-westonaria/hero.jpg',
    card: '/projects/western-mega-project-top-structures-westonaria/card.jpg',
    film: {
      src: '/video/proj-western-mega-top-structures.mp4',
      poster: '/posters/proj-western-mega-top-structures.jpg',
      caption:
        'Aerial film along the reinforced foundations laid out across the site.',
    },
    gallery: [
      {
        src: '/projects/western-mega-project-top-structures-westonaria/01.jpg',
        alt: 'The site from the air, foundations and platforms set out '
          + 'beside the existing township.',
        caption: 'Foundations and platforms set out beside the existing '
          + 'township.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/02.jpg',
        alt: 'Cast foundations and strip footings set out across the '
          + 'prepared platform, seen from the air.',
        caption: 'Strip footings cast across the prepared platform.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/03.jpg',
        alt: 'Foundations and cast platforms laid out across the cleared '
          + 'site.',
        caption: 'The cleared site, with platforms formed and foundations '
          + 'following.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/04.jpg',
        alt: 'A large reinforcement raft being fixed, with the team working '
          + 'across it and the neighbouring township beyond.',
        caption: 'A reinforcement raft being fixed, with the township beyond.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/05.jpg',
        alt: 'A roller and a backhoe working the platform, with the township '
          + 'beyond.',
        caption: 'A roller and backhoe working the platform to level.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/06.jpg',
        alt: 'The team laying damp-proof sheeting and reinforcement over the '
          + 'foundation bays.',
        caption: 'Damp-proof sheeting and reinforcement laid over the '
          + 'foundation bays.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/07.jpg',
        alt: 'Excavated foundation trenches set out in a grid, ready for '
          + 'reinforcement.',
        caption: 'Foundation trenches excavated to a grid, ready for steel.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/08.jpg',
        alt: 'A backhoe working alongside the team as reinforcement is '
          + 'placed.',
        caption: 'Steel placed by hand alongside the machine.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/09.jpg',
        alt: 'Foundation bays lined with damp-proof membrane and '
          + 'reinforcement, ready for concrete.',
        caption: 'Bays lined and reinforced, ready for concrete.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/10.jpg',
        alt: 'A long run of reinforced foundation bays laid out across the '
          + 'site.',
        caption: 'A long run of reinforced foundation bays.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/11.jpg',
        alt: 'Cast surface beds on the prepared platform, with the open veld '
          + 'beyond.',
        caption: 'Surface beds cast and curing on the prepared platform.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/12.jpg',
        alt: 'Cast surface beds on the prepared ground, with the open veld '
          + 'beyond.',
        caption: 'Completed surface beds, ready for the superstructure.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/13.jpg',
        alt: 'Foundations and a cast slab beside the existing houses.',
        caption: 'Foundations and a cast slab, with the existing houses '
          + 'alongside.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/14.jpg',
        alt: 'A roller compacting fill across the building platform.',
        caption: 'Compacting fill across the building platform.',
      },
      {
        src: '/projects/western-mega-project-top-structures-westonaria/15.jpg',
        alt: 'Damp-proof sheeting being laid over the foundation '
          + 'reinforcement.',
        caption: 'Damp-proof sheeting laid over the foundation reinforcement.',
      },
    ],
  },
  /*
   * Believers Family Church, Pretoria West — LKMD's own photographs of the
   * finished conversion, supplied 4 December 2026 with Website Content & Site
   * Map V11. Three frames came off a phone at full size; the rest arrived
   * through WhatsApp at 1600 px and 1200 px, so they are conformed to the
   * house spec but are softer than the drone work on the other projects.
   *
   * The street elevation is the page's hero and leads the gallery, because a
   * warehouse converted into a church is a story that has to be told from
   * the street. It had a history before it got there: the frame carries the
   * church's own sign board, with service times, two telephone numbers, an
   * email address and a website, so it was held back at first; the client
   * released it on 4 December as cheap advertising for the congregation;
   * and on 7 December LKMD asked for the board to come off.
   *
   * So it has been taken out rather than blacked out. The cladding behind it
   * is reconstructed from the wall's own rib texture and its shading above
   * and below the board, which is why the gable reads as continuous
   * sheeting. A black rectangle was the literal request and was rejected on
   * sight — it looks like censorship on a marketing page. The original
   * plate is kept outside the repo with the rest of the masters.
   */
  'believers-family-church-pretoria-west': {
    galleryHeading: 'The finished church',
    hero: '/projects/believers-family-church-pretoria-west/hero.jpg',
    card: '/projects/believers-family-church-pretoria-west/card.jpg',
    gallery: [
      {
        src: '/projects/believers-family-church-pretoria-west/13.jpg',
        alt: 'The church from the street: a dark industrial shed above a new '
          + 'white entrance block and canopy, behind a palisade fence.',
        caption: 'The building from the street. The industrial shed is the '
          + 'one that was here before; the white entrance block, canopy and '
          + 'glazed doors below it are new.',
      },
      {
        src: '/projects/believers-family-church-pretoria-west/01.jpg',
        alt: 'The main auditorium, rows of seating facing a timber-clad '
          + 'platform wall under a lined ceiling.',
        caption: 'The warehouse volume as it reads now: the roof lined and '
          + 'insulated, lighting set out on a grid, and the structure left '
          + 'clear so the full span serves the congregation.',
      },
      {
        src: '/projects/believers-family-church-pretoria-west/02.jpg',
        alt: 'The auditorium from the side aisle, seating and windows '
          + 'running the length of the hall.',
        caption: 'The same hall from the side aisle. The windows along the '
          + 'flank were kept and reglazed, so the room is daylit rather than '
          + 'lit only from the ceiling.',
      },
      {
        src: '/projects/believers-family-church-pretoria-west/03.jpg',
        alt: 'The raised platform at the front of the auditorium being '
          + 'carpeted in red.',
        caption: 'The raised platform being carpeted in the last weeks before '
          + 'handover, with the timber-clad wall above it already finished.',
      },
      {
        src: '/projects/believers-family-church-pretoria-west/04.jpg',
        alt: 'A carpeted office with a desk, visitor chairs and a sofa.',
        caption: 'One of the new offices built into the converted building.',
      },
      {
        src: '/projects/believers-family-church-pretoria-west/05.jpg',
        alt: 'The boardroom, with a timber table and leather chairs.',
        caption: 'The new boardroom, part of the office accommodation added '
          + 'alongside the worship hall.',
        portrait: true,
      },
      {
        src: '/projects/believers-family-church-pretoria-west/06.jpg',
        alt: 'A glazed screen set on a low plastered wall, with steps up to '
          + 'a doorway.',
        caption: 'A glazed screen on a low wall divides the new accommodation '
          + 'from the hall without closing off the light.',
      },
      {
        src: '/projects/believers-family-church-pretoria-west/07.jpg',
        alt: 'New ablutions: a urinal and two wall-hung basins against '
          + 'marble-effect tiling, with mirrors above.',
        caption: 'New ablution facilities, tiled floor to ceiling so the '
          + 'surfaces can be cleaned down after a full congregation.',
      },
      {
        src: '/projects/believers-family-church-pretoria-west/08.jpg',
        alt: 'A run of twin basins under a long mirror, with a doorway '
          + 'through to the lobby.',
        caption: 'The ablution lobby, with the basin run set away from the '
          + 'cubicles to keep people moving through.',
        portrait: true,
      },
      {
        src: '/projects/believers-family-church-pretoria-west/09.jpg',
        alt: 'A vessel basin on a vanity unit below a framed mirror.',
        caption: 'A vanity in one of the private washrooms serving the '
          + 'offices.',
        portrait: true,
      },
      {
        src: '/projects/believers-family-church-pretoria-west/10.jpg',
        alt: 'A corner shower enclosure with a black shower panel.',
        caption: 'A shower in the staff facilities, plumbed in as part of the '
          + 'new wet services.',
        portrait: true,
      },
      {
        src: '/projects/believers-family-church-pretoria-west/11.jpg',
        alt: 'A wall-hung WC with a hand shower, in a fully tiled cubicle.',
        caption: 'Wall-hung sanitaryware throughout, which leaves the floor '
          + 'clear to wash down.',
        portrait: true,
      },
      {
        src: '/projects/believers-family-church-pretoria-west/12.jpg',
        alt: 'Air-conditioning condensers mounted on the profiled cladding '
          + 'outside, above louvred windows.',
        caption: 'The industrial envelope kept and worked with: condensers '
          + 'and louvred windows fixed back to the original profiled '
          + 'cladding rather than a new skin.',
        portrait: true,
      },
    ],
  },

  /*
   * 4 Bedroom Duplex, Copperleaf Estate — twelve frames supplied by LKMD on
   * 4 December 2026, in the folder they named "Development - Copperleaf".
   * They arrived through WhatsApp at 1496x844, so they are the softest set on
   * the site; the originals are worth asking for. The owners are not named,
   * and no neighbouring house is identifiable in any frame.
   */
  'four-bedroom-duplex-copperleaf-estate-centurion': {
    galleryHeading: 'The completed home',
    hero: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/hero.jpg',
    card: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/card.jpg',
    gallery: [
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/01.jpg',
        alt: 'The finished house from the street: a double-storey duplex with '
          + 'white and charcoal elevations and a paved driveway.',
        caption: 'The completed house from the street, handed over in 2022.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/02.jpg',
        alt: 'The upper storey and a stone-clad chimney against the sky.',
        caption: 'The stone-clad chimney runs the full height of the '
          + 'elevation and carries the braai flue behind it.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/03.jpg',
        alt: 'The house from the side, showing the charcoal plaster, the '
          + 'stone chimney and the first-floor windows.',
        caption: 'The side elevation, where the charcoal plaster and the '
          + 'stone cladding meet the white upper storey.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/04.jpg',
        alt: 'The kitchen: white gloss units, a dark tiled splashback, a '
          + 'peninsula and pendant lights.',
        caption: 'The kitchen, with the peninsula set to keep the working '
          + 'run clear of the route through to the living space.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/05.jpg',
        alt: 'The scullery, an L-shaped dark worktop with overhead cupboards '
          + 'and a window to a side courtyard.',
        caption: 'The scullery behind the kitchen, so the appliances and the '
          + 'washing-up sit out of the main room.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/06.jpg',
        alt: 'The open-plan living and dining area, with stacking glazed '
          + 'doors onto the garden.',
        caption: 'The living and dining space opens onto the garden through '
          + 'stacking doors, so the two run as one in summer.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/07.jpg',
        alt: 'A covered patio with a built-in stone-clad braai and folding '
          + 'doors onto a paved courtyard and lawn.',
        caption: 'The covered patio and built-in braai, enclosed by folding '
          + 'doors so it works through the year.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/08.jpg',
        alt: 'A bedroom with fitted white wardrobes and a door through to an '
          + 'en-suite.',
        caption: 'A bedroom with its wardrobes built in and the en-suite '
          + 'through the far door.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/09.jpg',
        alt: 'Fitted wardrobes along a bedroom wall, with a window onto the '
          + 'estate.',
        caption: 'Joinery fitted wall to wall, which is how the duplex holds '
          + 'four bedrooms without losing floor space.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/10.jpg',
        alt: 'A bathroom with a twin vanity under a wide mirror.',
        caption: 'The family bathroom, with a twin vanity.',
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/11.jpg',
        alt: 'A freestanding bath beside a glazed shower enclosure.',
        caption: 'The main en-suite: a freestanding bath beside the shower, '
          + 'both served off the same wet wall.',
        portrait: true,
      },
      {
        src: '/projects/four-bedroom-duplex-copperleaf-estate-centurion/12.jpg',
        alt: 'The garage inside, with a sectional door and its motor.',
        caption: 'The garage, finished and fitted with an automated sectional '
          + 'door.',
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
