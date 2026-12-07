import type { NextConfig } from 'next';

/**
 * The site map moved every page to the addresses in the brief. Old addresses
 * are permanently redirected rather than left to 404, so any link already
 * shared still lands somewhere sensible — which is also what the brief asks
 * for if an older site exists on the domain.
 */
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/about',            destination: '/about-us',                   permanent: true },
      { source: '/group',            destination: '/about-us/our-people',        permanent: true },
      { source: '/sustainability',   destination: '/about-us/health-safety',     permanent: true },
      { source: '/privacy-policy',   destination: '/privacy-notice',             permanent: true },
      { source: '/cookie-policy',    destination: '/cookie-notice',              permanent: true },
      { source: '/terms',            destination: '/paia-manual',                permanent: true },
      // Pages not in the site map go to their nearest home. /market stays:
      // the Namibian mining research is real and is linked from the footer.
      { source: '/sectors',          destination: '/services',                   permanent: true },
      { source: '/insights',         destination: '/',                           permanent: true },

      // Renamed to the names and addresses the brief's page list gives,
      // 4 December 2026 (Website Content & Site Map V11).
      { source: '/services/civil-structural-engineering', destination: '/services/civil-infrastructure-services', permanent: true },
      { source: '/services/property-development-support', destination: '/services/property-development',           permanent: true },
      // Two project towns corrected by V11: Springs, not Boksburg, and
      // Katlehong, not Boksburg.
      { source: '/projects/wk-duplesis-primary-school-boksburg',        destination: '/projects/wk-du-plessis-primary-school-springs',        permanent: true },
      { source: '/projects/new-montic-factory-primary-school-boksburg', destination: '/projects/new-montic-factory-primary-school-katlehong', permanent: true },

      // Project 7 has carried three names. The brief's "Mega City Housing –
      // Randfontein" was a different, abandoned development; "Westonaria
      // Borwa" was our holding name from 29 November while LKMD were asked;
      // LKMD gave the real one on 7 December 2026. Both earlier addresses
      // redirect, including the brief's, which was live when the domain
      // went up.
      { source: '/projects/mega-city-housing-randfontein', destination: '/projects/western-mega-project-top-structures-westonaria', permanent: true },
      { source: '/projects/westonaria-borwa-westonaria',   destination: '/projects/western-mega-project-top-structures-westonaria', permanent: true },
    ];
  },
};

export default nextConfig;
