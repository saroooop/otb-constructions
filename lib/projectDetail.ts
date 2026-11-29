/**
 * THE WRITTEN DETAIL OF A PROJECT, KEYED BY SLUG.
 *
 * Key facts, the account of the work, the scope list and the outcome — the
 * copy LKMD supply per project in the Website Content & Site Map. It is their
 * wording, published as written, exactly like the rest of the brief.
 *
 * WHY THIS LIVES HERE AND NOT IN THE DATABASE, FOR NOW
 * The same reason `lib/media.ts` does. `lib/db.ts` reads projects from
 * Supabase and falls back to `lib/site.ts` when the database is unreachable,
 * and that fallback is load bearing — the free tier pauses after seven days
 * idle. The Supabase `projects` select carries none of these columns, so a
 * project read from the database would render with its narrative missing
 * while the same project read from the fallback rendered in full. Keying the
 * detail off the slug in the codebase means both paths render identically.
 *
 * WHEN THE EDITOR PLATFORM ARRIVES these fields become columns on the
 * `projects` table and this file becomes the fallback, not the source. The
 * shape below is deliberately the shape those columns should take.
 *
 * A project with no entry here renders exactly as all seven did before: key
 * facts limited to location, sector and service, and the standing note that
 * written detail is being prepared.
 */

export type ProjectDetail = {
  /** Commissioning client, as LKMD name them. */
  client?: string;
  /** Implementing agent, where the brief names one. */
  implementingAgent?: string;
  /**
   * Location as the brief writes it, where that is more precise than the town
   * the project is titled by — "Observatory, Johannesburg, Gauteng" against a
   * page titled "… – Johannesburg".
   */
  location?: string;
  /**
   * Services as one line. A project can run across more than one of them and
   * the brief writes them joined; the page still cross-links to the single
   * `serviceSlug` on the project itself.
   */
  services?: string;
  /**
   * How LKMD held the work — principal contractor, subcontractor, executing
   * contractor for another firm. Published because it is the honest answer and
   * because the public award record names the main contractor anyway.
   */
  role?: string;
  /** Years of the work, as written: "2023–2024". */
  years?: string;
  /** "Completed", "In progress", "On hold". */
  status?: string;
  /** One or two paragraphs on the project. Each string is a paragraph. */
  about?: string[];
  /** A line introducing the scope list, where the brief gives one. */
  scopeIntro?: string;
  /** The scope of works, as a list. */
  scope?: string[];
  /** What was handed over. */
  outcome?: string;
};

/** All seven write-ups from Site Map V6, published as written. */
export const projectDetail: Record<string, ProjectDetail> = {
  'athlone-girls-high-school-johannesburg': {
    client: 'Gauteng Department of Infrastructure Development',
    location: 'Observatory, Johannesburg, Gauteng',
    services: 'Building Construction · Refurbishment, Renovation & Maintenance',
    role: 'Executed the works on behalf of Temi Construction',
    years: '2023–2024',
    status: 'Completed',
    about: [
      'Athlone Girls High School is a public secondary school in Observatory, Johannesburg. The project, carried out for the Gauteng Department of Infrastructure Development, upgraded the school’s existing buildings and added new facilities for learners and staff.',
    ],
    scope: [
      'Refurbishment of the existing school buildings',
      'A new classroom block',
      'A school hall',
      'Administration offices',
      'A media centre and laboratories',
      'Toilet facilities',
      'Sports facilities',
    ],
    outcome: 'A fully functioning school was handed over in 2024.',
  },
  'five-inner-city-hostels-refurbishment-johannesburg': {
    client: 'Gauteng Department of Human Settlements',
    location: 'Johannesburg inner city, Gauteng',
    services: 'Refurbishment, Renovation & Maintenance · Civil Infrastructure Services',
    role: 'Executing the works on behalf of Temi Construction',
    years: '2024 to date',
    status: 'In progress',
    about: [
      'The Gauteng Department of Human Settlements is refurbishing five of its inner-city hostels in Johannesburg: George Goch, MBA, Murray & Roberts, Jeppe and Denver. The project restores the buildings and the services around them, so residents have safe, working homes.',
    ],
    scopeIntro: 'The same scope of work applies at all five hostels:',
    scope: [
      'Structural repairs',
      'Roofing and waterproofing',
      'Plumbing and electrical installations',
      'Ablutions and kitchens',
      'Windows and doors',
      'Tiling, flooring and painting',
      'Fire safety',
      'Water, sewer and electrical reticulation',
      'Road works, paving and other external works',
    ],
    outcome: 'Work is under way at all five hostels, with local labour from the surrounding communities.',
  },
  'saps-ennerdale-police-station-ennerdale': {
    client: 'South African Police Service',
    location: 'Ennerdale, Gauteng',
    services: 'Building Construction',
    role: 'Executing the works on behalf of Temi Construction',
    years: '2024 to date',
    status: 'In progress',
    about: [
      'The South African Police Service needs a new police station to serve the Ennerdale community, south of Johannesburg. The project delivers the complete station on a new site.',
    ],
    scope: [
      'Construction of the entire police station',
      'All external works',
    ],
    outcome: 'Construction is under way.',
  },
  'wk-du-plessis-primary-school-springs': {
    client: 'Gauteng Department of Infrastructure Development',
    location: 'Springs, Gauteng',
    services: 'Building Construction',
    role: 'Executed the works on behalf of Temi Construction',
    years: '2025',
    status: 'Completed',
    about: [
      'WK du Plessis Primary School is a new public primary school in Springs, Ekurhuleni. The project delivered the entire school, from classrooms to sports fields.',
    ],
    scope: [
      'Classrooms',
      'Administration block',
      'School hall',
      'Media centre and laboratories',
      'Toilet facilities',
      'Sports fields',
      'Parking and fencing',
    ],
    outcome: 'The completed school was handed over in 2025.',
  },
  'new-montic-factory-primary-school-katlehong': {
    client: 'Gauteng Department of Education',
    implementingAgent: 'Development Bank of Southern Africa (DBSA)',
    location: 'Katlehong, Gauteng',
    services: 'Building Construction',
    role: 'Executing the works on behalf of A&P Civils',
    years: '2025 to date',
    status: 'In progress',
    about: [
      'New Montic Factory Primary School is a new public primary school in Katlehong, Ekurhuleni, built for the Gauteng Department of Education. The Development Bank of Southern Africa is the implementing agent.',
    ],
    scope: [
      'Classrooms',
      'Administration block',
      'School hall',
      'Media centre and laboratories',
      'Toilet facilities',
      'Sports fields',
      'Parking and fencing',
    ],
    outcome: 'Construction is under way.',
  },
  'veritas-warehouse-nelspruit': {
    client: 'Veritas Engineering',
    location: 'Nelspruit, Mpumalanga',
    services: 'Building Construction · Civil Infrastructure Services',
    role: 'Main contractor',
    years: '2025 to date',
    status: 'In progress',
    about: [
      'Veritas Engineering needs a new warehouse in Nelspruit. As main contractor, LKMD is delivering the complete facility, from the building to the roads and services around it.',
    ],
    scope: [
      'Steel structure and cladding',
      'Offices',
      'Toilets and wet services',
      'Loading bays',
      'Surfaced yard and road works',
      'Drainage and civil works',
      'Fencing',
    ],
    outcome: 'Construction is under way, with local labour and local suppliers from the Nelspruit area.',
  },
  'mega-city-housing-randfontein': {
    client: 'Gauteng Department of Human Settlements',
    location: 'Randfontein, Gauteng',
    services: 'Building Construction',
    role: 'Executing the works on behalf of Vumah Management Group',
    years: '2026 to date',
    status: 'In progress',
    about: [
      'Mega City is a Gauteng Department of Human Settlements housing project in Randfontein, on the West Rand. It provides RDP houses for qualifying families.',
    ],
    scope: [
      'Construction of RDP houses',
    ],
    outcome: 'Construction is under way, with local labour from the surrounding communities.',
  },
};

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  return projectDetail[slug];
}
