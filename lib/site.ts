/**
 * Final website copy.
 *
 * Source: "LKMD Construction – Website Content & Site Map (Final)",
 * 22 November 2026. The brief says "publish the copy exactly as written",
 * so this file holds it verbatim. Anything the brief marks [To be supplied]
 * is an empty string here, and every component that renders one of those
 * fields must hide the whole line when it is empty — the brief is explicit
 * that no placeholder text may appear on the live site.
 */

/* ── Navigation: six sections, 18 pages ───────────────────── */
export const mainNav = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about-us',
    children: [
      { label: 'Who We Are',     href: '/about-us' },
      { label: 'Our People',     href: '/about-us/our-people' },
      { label: 'Health & Safety', href: '/about-us/health-safety' },
      { label: 'LKMD Cares',     href: '/about-us/lkmd-cares' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'All Services',                        href: '/services' },
      { label: 'Building Construction',               href: '/services/building-construction' },
      { label: 'Civil Infrastructure Services',       href: '/services/civil-infrastructure-services' },
      { label: 'Refurbishment, Renovation & Maintenance', href: '/services/refurbishment-renovation-maintenance' },
      { label: 'Construction Management',             href: '/services/construction-management' },
      { label: 'Design & Construct',                  href: '/services/design-and-construct' },
      { label: 'Property Development',                href: '/services/property-development' },
      { label: 'Mining Infrastructure',               href: '/mining' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Careers',  href: '/careers' },
  { label: 'Contact',  href: '/contact' },
];

/* ── The standard call-to-action band ─────────────────────── */
export const ctaBand = {
  heading: 'Discuss your project with LKMD.',
  body:
    'Tell us where your project is based, what it involves and what stage it '
    + 'has reached. We’ll direct your enquiry to the relevant team.',
  buttons: [
    { label: 'Discuss your project', href: '/contact' },
    { label: 'View our projects', href: '/projects' },
  ],
};

/* ── Home ─────────────────────────────────────────────────── */
export const home = {
  title: 'LKMD Construction | Building & Civil Engineering Contractor, South Africa',
  description:
    'LKMD Construction plans, designs and builds schools, housing, public buildings, industrial facilities and civil infrastructure for clients across South Africa.',
  heroHeadline: 'Building and civil engineering across South Africa',
  heroBody:
    'LKMD Construction plans, designs and delivers building and civil '
    + 'engineering projects for government, commercial, industrial and '
    + 'residential clients. Our work includes new schools and public '
    + 'buildings, housing infrastructure, warehouses and the refurbishment '
    + 'of existing properties.',
  introHeading: 'One team from planning to handover',
  introBody:
    'We bring architects, engineers, quantity surveyors, project managers '
    + 'and site teams together around the needs of each project. Our project '
    + 'managers plan the programme and resources, our site teams coordinate '
    + 'the work, and our Quality Control team checks materials and '
    + 'workmanship through to handover.',
  whyHeading: 'Why choose LKMD',
  why: [
    { title: 'Experience and expertise', body: 'Our engineers and construction managers support technically complex projects and keep them on time and within budget.' },
    { title: 'Local knowledge',          body: 'We work with public and private clients in several provinces, and we understand the communities and local markets where we build.' },
    { title: 'Managing complexity',      body: 'We understand the many disciplines on a construction site and coordinate them closely, so projects run smoothly.' },
    { title: 'Commitment to quality',    body: 'Quality control and quality assurance are a department of their own at LKMD, not an afterthought.' },
  ],
  caresLine: {
    heading: 'Working with local communities',
    body:
      'We give interns practical experience across all seven departments. '
      + 'Where possible, we hire locally and work with suppliers and '
      + 'subcontractors in the communities where we build.',
  },
};

/**
 * CLIENTS, AS THE BRIEF WRITES THEM.
 *
 * Two groups, names only. The Website Content & Site Map carries a developer
 * note on this section — "Show as text only, in the two groups below. No
 * logos." — and the Quality section forbids any other company's logo, name or
 * metadata anywhere on the site or in its code, with exactly one exception:
 * the client and contractor names here, as text.
 *
 * The seven logo files that used to render here came from LKMD's old company
 * profile and were never asked for. Five of the names were not LKMD clients
 * at all. Removed on the client's instruction, 4 December 2026.
 */
export const clientGroups: { heading: string; lead: string; names: string[] }[] = [
  {
    heading: 'Clients we have delivered for',
    lead: 'Our construction work has been delivered for clients including:',
    names: [
      'Veritas Engineering',
      'Believers Family Church',
      'Department of Infrastructure Development',
      'Development Bank of Southern Africa',
      'Department of Education',
      'Department of Human Settlements',
      'PURCO SA',
    ],
  },
  {
    heading: 'A reliable partner to main contractors',
    lead: 'We have carried out works on behalf of main contractors including:',
    names: [
      'Temi Construction',
      'Zaeng Consulting & Construction Engineering',
      'A&P Civils',
      'Vumah Management Group',
    ],
  },
];

export const clientTypes = [
  'Government agencies',
  'Local authorities',
  'Commercial developers',
  'Industrial businesses',
  'Private residential clients',
];

/* ── The six services ─────────────────────────────────────── */
export type Service = {
  slug: string;
  title: string;
  short: string;
  image: string;
  pageTitle: string;
  description: string;
  heading: string;
  intro: string;
  sections: { heading: string; items: { title: string; body: string }[] }[];
  /** This service's own hero film. Every service page shared one film,
   *  which made six pages feel like one page with the words swapped. */
  video?: string;
  poster?: string;
  note?: string;
  /** Extra photographs for this discipline. Optional: a service without a
   *  gallery simply does not render the strip, so adding one later is a data
   *  change and not a template change. */
  gallery?: { src: string; alt: string }[];
  relatedProjects: string[];
};

export const services: Service[] = [
  {
    slug: 'building-construction',
    title: 'Building Construction',
    short:
      'New buildings and extensions for public, residential, commercial '
      + 'and industrial clients.',
    image: '/lkmd/site-team.jpg',
    pageTitle: 'Building Construction Contractor | LKMD Construction',
    description:
      'LKMD Construction builds housing, schools, hospitals, offices, retail units, factories and public buildings for public and private clients in South Africa.',
    heading: 'New buildings, delivered complete and ready for use',
    intro:
      'We construct residential, commercial, industrial and public buildings for government and private clients, and deliver them on time and within budget.',
    video:  '/video/svc-building-construction.mp4',
    poster: '/posters/svc-building-construction.jpg',
    sections: [
      {
        heading: 'What we build',
        items: [
          { title: 'Housing', body: 'Private and public housing, from individual homes to large residential developments.' },
          { title: 'Schools and hospitals', body: 'New education and healthcare facilities, and extensions to existing ones.' },
          { title: 'Offices and retail units', body: 'Commercial buildings for owners, developers and tenants.' },
          { title: 'Factories and industrial buildings', body: 'Warehouses, factories and industrial facilities.' },
          { title: 'Public buildings', body: 'Facilities for national, provincial and local government.' },
        ],
      },
      {
        heading: 'How we deliver',
        items: [
          { title: 'Planned from the start', body: 'Our project managers set the programme, resources and risks before work begins.' },
          { title: 'Run by experienced site teams', body: 'Site managers, supervisors and foremen manage the work every day.' },
          { title: 'Checked at every stage', body: 'Our Quality Control department checks materials and workmanship through to handover.' },
          { title: 'Safe by design', body: 'Every site has inductions, risk assessments and SHE officers.' },
        ],
      },
    ],
    gallery: [
      { src: '/lkmd/scaffold-crew.jpg', alt: 'An LKMD crew working the scaffold on a building under construction' },
      { src: '/lkmd/drawings-night.jpg', alt: 'Site engineers checking drawings on a night shift' },
    ],
    relatedProjects: [
      'athlone-girls-high-school-johannesburg',
      'saps-ennerdale-police-station-ennerdale',
      'wk-du-plessis-primary-school-springs',
      'new-montic-factory-primary-school-katlehong',
      'veritas-warehouse-nelspruit',
      'western-mega-project-top-structures-westonaria',
    ],
  },
  {
    /* Renamed from 'civil-structural-engineering' / 'Civil & Structural
     * Engineering' to the name and address the brief's page list gives.
     * The old address redirects — see `next.config.ts`. */
    slug: 'civil-infrastructure-services',
    title: 'Civil Infrastructure Services',
    short:
      'Engineering design, technical reports and civil works for roads, '
      + 'infrastructure and building projects.',
    image: '/lkmd/tower.jpg',
    pageTitle: 'Civil Infrastructure Services | LKMD Construction',
    description:
      'Civil infrastructure services from LKMD Construction: roads, highways, new routes and infrastructure projects, backed by engineering designs, reports and calculations.',
    heading: 'Infrastructure built on sound engineering',
    intro:
      'Our engineers work across a wide range of disciplines on infrastructure and building projects for public and private clients. As a specialist engineering and construction company, we can manage all of a client’s engineering requirements.',
    video:  '/video/svc-civil-structural.mp4',
    poster: '/posters/svc-civil-structural.jpg',
    sections: [
      {
        heading: 'What we build',
        items: [
          { title: 'Roads and highways', body: 'New roads, highways and new routes.' },
          { title: 'Repairs and maintenance programmes', body: 'Planned repair and maintenance of existing infrastructure.' },
          { title: 'Civil works for building projects', body: 'The engineering and civil works that new buildings need.' },
        ],
      },
    ],
    note:
      'We provide detailed designs, engineering reports and technical calculations for construction works, so every project is properly planned before it starts and expertly managed as it is built.',
    gallery: [
      { src: '/lkmd/engineer-span.jpg', alt: 'An LKMD engineer on site beside a bridge span' },
      { src: '/lkmd/road-surfacing.jpg', alt: 'A road crew laying and levelling asphalt behind the paver' },
      { src: '/lkmd/roadworks-verge.jpg', alt: 'Roadworks and verge reinstatement on a rural route' },
    ],
    relatedProjects: [
      'five-inner-city-hostels-refurbishment-johannesburg',
      'veritas-warehouse-nelspruit',
    ],
  },
  {
    slug: 'refurbishment-renovation-maintenance',
    title: 'Refurbishment, Renovation & Maintenance',
    short: 'Building upgrades, repairs and planned maintenance.',
    image: '/lkmd/refurb-interior.jpg',
    pageTitle: 'Refurbishment, Renovation & Maintenance | LKMD Construction',
    description:
      'Refurbishment, renovation, repairs and maintenance for commercial, residential and public sector properties, from minor repairs to full refurbishments.',
    heading: 'Keeping buildings in excellent condition',
    intro:
      'From minor repairs and redecoration to full building refurbishments and long-term maintenance contracts, our team takes care of commercial, residential and public sector properties.',
    video:  '/video/svc-refurbishment.mp4',
    poster: '/posters/svc-refurbishment.jpg',
    sections: [
      {
        heading: 'What we do',
        items: [
          { title: 'Refurbishment', body: 'Refurbishment and decoration projects for commercial, domestic and public sector clients, from minor redecoration to full building refurbishments.' },
          { title: 'Renovation works', body: 'We help private and public sector landlords renovate and manage their properties, from single buildings to large residential projects.' },
          { title: 'Repairs and maintenance', body: 'Ongoing repairs and maintenance for all types of property, to keep them in excellent condition and prevent major problems.' },
        ],
      },
    ],
    note:
      'We offer a one-stop solution, from minor repairs to major engineering works. Clients deal with one team, however large or small the job.',
    relatedProjects: [
      'athlone-girls-high-school-johannesburg',
      'five-inner-city-hostels-refurbishment-johannesburg',
      'believers-family-church-pretoria-west',
    ],
  },
  {
    slug: 'construction-management',
    title: 'Construction Management',
    short:
      'Programme planning, site management, subcontractor coordination and '
      + 'progress reporting.',
    image: '/lkmd/engineer-white.jpg',
    pageTitle: 'Construction & Project Management | LKMD Construction',
    description:
      'Pre-construction planning, construction monitoring, site management and project management services from LKMD Construction.',
    heading: 'Professional management from planning to handover',
    intro:
      'Professional construction management is vital to a project’s success. LKMD offers a comprehensive range of construction management services, with the scope and experience to provide a fully integrated approach.',
    video:  '/video/svc-construction-management.mp4',
    poster: '/posters/svc-construction-management.jpg',
    sections: [
      {
        heading: 'Our construction management services',
        items: [
          { title: 'Pre-construction planning and design', body: 'Programme, budget, resources and risks agreed before work starts.' },
          { title: 'Construction monitoring', body: 'Progress, cost and quality tracked and reported throughout the build.' },
          { title: 'Site management', body: 'Experienced site managers and supervisors running the site every day.' },
          { title: 'Project management', body: 'One team coordinating design, construction and subcontractors to completion.' },
        ],
      },
    ],
    note:
      'Our Quality Control and Safety, Health & Environment departments support every project we manage, so standards are checked and kept from the first day on site to handover.',
    relatedProjects: [],
  },
  {
    slug: 'design-and-construct',
    title: 'Design & Construct',
    short:
      'A single appointment covering design coordination and construction '
      + 'through to handover.',
    image: '/lkmd/crane-sunset.jpg',
    pageTitle: 'Design & Construct | LKMD Construction',
    description:
      'LKMD Construction manages building and engineering projects from the design phase through to completion under one design and construct contract.',
    heading: 'From the first drawing to the finished project',
    intro:
      'With extensive experience in design management and design and construct projects, our team can manage your building or engineering project from the design phase through to completion.',
    video:  '/video/svc-design-and-construct.mp4',
    poster: '/posters/svc-design-and-construct.jpg',
    sections: [
      {
        heading: 'How it works',
        items: [
          { title: 'One point of responsibility', body: 'One team is accountable for both design and construction.' },
          { title: 'Design management', body: 'Our architects and engineers lead and coordinate the design, so it can be built efficiently.' },
          { title: 'Design informed by construction', body: 'The people who will build the project shape the design, which keeps cost and programme realistic.' },
          { title: 'Delivery to completion', body: 'The same team carries the project through construction to handover.' },
        ],
      },
    ],
    relatedProjects: [],
  },
  {
    /* Renamed from 'property-development-support' / 'Property Development
     * Support' to match the brief's page list. The old address redirects. */
    slug: 'property-development',
    title: 'Property Development',
    short:
      'Early technical advice and delivery support for residential and '
      + 'commercial developments.',
    image: '/lkmd/development-mixeduse.jpg',
    pageTitle: 'Property Development | LKMD Construction',
    description:
      'Consulting, engineering and construction support for residential and commercial property developments, from inception to completion.',
    heading: 'Support for your development, from inception to completion',
    intro:
      'We bring our consulting, engineering and construction expertise to property developments for residential and commercial clients, and manage them from the first idea to the finished building.',
    video:  '/video/svc-property-development.mp4',
    poster: '/posters/svc-property-development.jpg',
    sections: [
      {
        heading: 'What we support',
        items: [
          { title: 'Office buildings', body: '' },
          { title: 'Retail complexes', body: '' },
          { title: 'Residential developments', body: '' },
        ],
      },
      {
        heading: 'How we help',
        items: [
          { title: 'Early advice', body: 'Consulting and engineering input while the development is being planned.' },
          { title: 'Design and construction', body: 'Design management and construction delivered by one team.' },
          { title: 'Management to completion', body: 'Project management through to handover.' },
        ],
      },
      /* Added from V11. The brief's developer note for this block is explicit:
       * show these two projects here, and do not name the owners. */
      {
        heading: 'Project experience',
        items: [
          {
            title: '4 Bedroom Duplex, Copperleaf Estate — Centurion',
            body:
              'Construction of an ultra-modern, upmarket four-bedroom duplex '
              + 'house in Copperleaf Golf & Country Estate, Centurion, '
              + 'Gauteng. A private development, completed in 2022. LKMD '
              + 'handled the entire project, from design through construction '
              + 'to handover.',
          },
          {
            title: '4 Bedroom Duplex, Century Manor — Centurion',
            body:
              'Construction of an ultra-modern, upmarket four-bedroom duplex '
              + 'house in Century Manor Estate, Irene, Centurion, Gauteng. A '
              + 'private development, completed in 2023. LKMD handled the '
              + 'entire project, from design through construction to handover.',
          },
        ],
      },
    ],
    note:
      'We have built ultra-modern, upmarket homes for private clients in '
      + 'secure residential estates in Centurion.',
    relatedProjects: [],
  },
];

/* ── The three areas of expertise (services overview) ─────── */
export const expertise = [
  { title: 'Construction', body: 'Construction projects keep growing in complexity. We have the skills and local knowledge to deliver them, from refurbishments to major new builds.' },
  { title: 'Construction management', body: 'Professional management is vital to a project’s success. We offer a fully integrated approach, from pre-construction planning to handover.' },
  { title: 'Engineering', body: 'Our engineers work across a wide range of disciplines on infrastructure and building projects for public and private clients.' },
];

/* ── The seven projects published at launch ───────────────── */
export type Project = {
  slug: string;
  title: string;
  town: string;
  province: string;
  sector: string;
  service: string;
  serviceSlug: string;
  onHome: boolean;
  summary: string;
  image: string;
};

/**
 * How a project's name and its town read together, on a card, in an `h1`,
 * in a page title and in alt text.
 *
 * The brief's own convention is “<name> – <town>”, and that is what this
 * returns. One project's name carries a dash of its own — “Western Mega
 * Project – Top Structures” — and a second dash behind it reads as a list
 * rather than as a place, so a name that already has one takes a comma.
 */
export function projectLabel(title: string, town: string): string {
  return title.includes('–') ? `${title}, ${town}` : `${title} – ${town}`;
}

export const projects: Project[] = [
  {
    slug: 'athlone-girls-high-school-johannesburg',
    title: 'Athlone Girls High School', town: 'Johannesburg', province: 'Gauteng',
    sector: 'Education', service: 'Building Construction', serviceSlug: 'building-construction',
    onHome: true,
    summary:
      'LKMD Construction refurbished existing buildings and built new '
      + 'facilities at Athlone Girls High School in Johannesburg, Gauteng.',
    image: '/lkmd/concrete.jpg',
  },
  {
    slug: 'five-inner-city-hostels-refurbishment-johannesburg',
    title: 'Five Inner City Hostels Refurbishment', town: 'Johannesburg', province: 'Gauteng',
    sector: 'Housing & Human Settlements', service: 'Refurbishment, Renovation & Maintenance',
    serviceSlug: 'refurbishment-renovation-maintenance', onHome: false,
    summary:
      'LKMD Construction is refurbishing five inner-city hostels in '
      + 'Johannesburg for the Gauteng Department of Human Settlements.',
    image: '/lkmd/highrise.jpg',
  },
  {
    slug: 'saps-ennerdale-police-station-ennerdale',
    title: 'SAPS Ennerdale Police Station', town: 'Ennerdale', province: 'Gauteng',
    sector: 'Government & Public Buildings', service: 'Building Construction',
    serviceSlug: 'building-construction', onHome: true,
    summary:
      'LKMD Construction is building a new police station for the South '
      + 'African Police Service in Ennerdale, Gauteng.',
    image: '/lkmd/skybridge.jpg',
  },
  {
    /* Springs, not Boksburg, and "du Plessis" in full: both corrected from
     * Website Content & Site Map V11, 3 December 2026. The old address
     * redirects — see `next.config.ts`. */
    slug: 'wk-du-plessis-primary-school-springs',
    title: 'WK du Plessis Primary School', town: 'Springs', province: 'Gauteng',
    sector: 'Education', service: 'Building Construction', serviceSlug: 'building-construction',
    onHome: false,
    summary:
      'LKMD Construction built WK du Plessis Primary School, a new school '
      + 'in Springs, Gauteng.',
    image: '/lkmd/site-team.jpg',
  },
  {
    /* Katlehong, not Boksburg — V11, and it matches the tender record. */
    slug: 'new-montic-factory-primary-school-katlehong',
    title: 'New Montic Factory Primary School', town: 'Katlehong', province: 'Gauteng',
    sector: 'Education', service: 'Building Construction', serviceSlug: 'building-construction',
    onHome: false,
    summary:
      'LKMD Construction is building New Montic Factory Primary School, a '
      + 'new school in Katlehong, Gauteng.',
    image: '/lkmd/engineers-laptop.jpg',
  },
  {
    slug: 'veritas-warehouse-nelspruit',
    title: 'Veritas Warehouse', town: 'Nelspruit', province: 'Mpumalanga',
    sector: 'Industrial & Commercial', service: 'Building Construction',
    serviceSlug: 'building-construction', onHome: true,
    summary:
      'LKMD Construction is building a new warehouse for Veritas '
      + 'Engineering in Nelspruit, Mpumalanga.',
    image: '/lkmd/tower.jpg',
  },
  {
    /* The name has moved twice. The brief called it "Mega City Housing –
     * Randfontein", which was a different and abandoned development; it was
     * published as "Westonaria Borwa" from 29 November while LKMD were asked
     * what the project is actually called. Shola answered on 7 December:
     * **Western Mega Project – Top Structures**, and that is the name here.
     * Both earlier addresses redirect — see `next.config.ts`.
     *
     * "Top structures" is the human-settlements term for the houses
     * themselves, as against the bulk and internal services beneath them, so
     * the project's own name states the package LKMD hold. The photographs
     * are of that work at its early stages. */
    slug: 'western-mega-project-top-structures-westonaria',
    title: 'Western Mega Project – Top Structures', town: 'Westonaria', province: 'Gauteng',
    sector: 'Housing & Human Settlements', service: 'Building Construction',
    serviceSlug: 'building-construction', onHome: true,
    summary:
      'LKMD Construction is building the top structures for the Western Mega '
      + 'Project housing development in Westonaria, Gauteng. The gallery '
      + 'shows the work so far: platform compaction, foundation trenches, '
      + 'reinforcement and concrete surface beds.',
    image: '/lkmd/crane-sunset.jpg',
  },
  {
    slug: 'believers-family-church-pretoria-west',
    title: 'Believers Family Church', town: 'Pretoria West', province: 'Gauteng',
    sector: 'Community & Religious', service: 'Refurbishment, Renovation & Maintenance',
    serviceSlug: 'refurbishment-renovation-maintenance', onHome: true,
    summary:
      'LKMD Construction converted an existing industrial warehouse in '
      + 'Pretoria West into an ultra-modern church for Believers Family '
      + 'Church.',
    image: '/lkmd/refurb-interior.jpg',
  },
  {
    /* Both duplexes are private developments. The brief's developer note is
     * explicit: do not name the owners. "Private client" is the client. */
    slug: 'four-bedroom-duplex-copperleaf-estate-centurion',
    title: '4 Bedroom Duplex, Copperleaf Estate', town: 'Centurion', province: 'Gauteng',
    sector: 'Residential (private)', service: 'Property Development',
    serviceSlug: 'property-development', onHome: true,
    summary:
      'LKMD Construction designed and built an ultra-modern, upmarket '
      + 'four-bedroom duplex house in Copperleaf Golf & Country Estate, '
      + 'Centurion.',
    image: '/lkmd/development-mixeduse.jpg',
  },
  {
    slug: 'four-bedroom-duplex-century-manor-centurion',
    title: '4 Bedroom Duplex, Century Manor', town: 'Centurion', province: 'Gauteng',
    sector: 'Residential (private)', service: 'Property Development',
    serviceSlug: 'property-development', onHome: false,
    summary:
      'LKMD Construction designed and built an ultra-modern, upmarket '
      + 'four-bedroom duplex house in Century Manor Estate, Irene, '
      + 'Centurion.',
    image: '/lkmd/development-handover.jpg',
  },
];

/* ── Enquiry form ─────────────────────────────────────────── */
export const enquiryTypes = [
  'A new construction project',
  'Refurbishment, repairs or maintenance',
  'Property development',
  'Supplying or subcontracting',
  'Something else',
];

export const formMessages = {
  sent:    'Thank you. Your enquiry is with the LKMD team and we will reply as soon as we can.',
  error:   'Your enquiry could not be sent. Please try again, or email info@lkmd.co.za.',
  missing: 'This field is required.',
  consent: 'I agree that LKMD Construction may use these details to respond to my enquiry, as set out in the Privacy Notice.',
};

export const cookieBanner = {
  text:
    'We use optional analytics cookies to understand how visitors use this '
    + 'website. You can accept or decline them.',
  accept: 'Accept analytics',
  decline: 'Decline analytics',
  link: { label: 'Cookie Notice', href: '/cookie-notice' },
};

export const notFound = {
  heading: 'Page not found',
  body: 'We couldn’t find the page you were looking for. It may have moved, or the address may be mistyped.',
  links: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
  ],
};

/* ── Organisational structure ─────────────────────────────
   From the 30-page LKMD company profile (the organogram page). The website
   brief names the seven departments but not their size; the profile gives
   the actual role counts, which is stronger evidence than a description.
   The headline figures are DERIVED from this list, so they can never drift
   from it.                                                                */
export const orgDepartments = [
  {
    name: 'Project Management',
    body: 'Architects, project managers and construction managers who plan and lead each project.',
    roles: [
      { role: 'Architects', n: 3 },
      { role: 'Project Managers', n: 4 },
      { role: 'Construction Managers', n: 6 },
      { role: 'Interns', n: 8 },
    ],
  },
  {
    name: 'Site Management',
    body: 'Site managers, site supervisors and foremen who run our sites day to day.',
    roles: [
      { role: 'Site Managers', n: 4 },
      { role: 'Site Supervisors', n: 4 },
      { role: 'Foremen', n: 8 },
      { role: 'Interns', n: 7 },
    ],
  },
  {
    name: 'Safety, Health & Environment',
    body: 'SHE officers, first aid officers and OHS trainers who keep every site safe.',
    roles: [
      { role: 'SHE Officers', n: 4 },
      { role: 'First Aid Officers', n: 3 },
      { role: 'OHS Trainers', n: 2 },
      { role: 'Interns', n: 3 },
    ],
  },
  {
    name: 'Quality Control',
    body: 'Quality control and quality assurance officers who check materials and workmanship at every stage.',
    roles: [
      { role: 'QC Officers', n: 3 },
      { role: 'QA Officer', n: 1 },
      { role: 'QM Trainers', n: 1 },
      { role: 'Interns', n: 1 },
    ],
  },
  {
    name: 'Tender Administration',
    body: 'Quantity surveyors, engineers and town planners who price, plan and prepare our tenders.',
    roles: [
      { role: 'Quantity Surveyors', n: 8 },
      { role: 'Engineers', n: 3 },
      { role: 'Town Planners', n: 1 },
      { role: 'Interns', n: 4 },
    ],
  },
  {
    name: 'Logistics',
    body: 'Procurement officers, drivers and our marketing team, who keep materials, equipment and people moving.',
    roles: [
      { role: 'Procurement Officers', n: 2 },
      { role: 'Drivers', n: 4 },
      { role: 'Marketers', n: 2 },
      { role: 'Interns', n: 1 },
    ],
  },
  {
    name: 'Office Administration',
    body: 'Human resources, secretarial support and a social facilitator who works with the communities around our projects.',
    roles: [
      { role: 'General Secretary', n: 3 },
      { role: 'Social Facilitator', n: 1 },
      { role: 'HR Officer', n: 1 },
      { role: 'Interns', n: 3 },
    ],
  },
];

export const orgLeadership = [
  'Board of Directors',
  'Managing Director',
  'Deputy Managing Director',
  'Deputy Managing Director',
];

/** Derived, so the figures cannot drift from the chart above. */
export const headcount = {
  total: orgDepartments.reduce((t, d) => t + d.roles.reduce((s, r) => s + r.n, 0), 0),
  interns: orgDepartments.reduce(
    (t, d) => t + d.roles.filter(r => r.role === 'Interns').reduce((s, r) => s + r.n, 0), 0),
  departments: orgDepartments.length,
};
