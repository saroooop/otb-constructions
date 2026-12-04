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
    ];
  },
};

export default nextConfig;
