import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ProjectBrowser from '@/components/ProjectBrowser';
import CtaBand from '@/components/CtaBand';
import { getProjects } from '@/lib/db';
import { services } from '@/lib/site';
import { getProjectDetail } from '@/lib/projectDetail';

export const metadata: Metadata = {
  title: 'Our Projects | LKMD Construction',
  description:
    'Schools, housing, public buildings, refurbishment and industrial projects delivered by LKMD Construction in Gauteng and Mpumalanga.',
};

/** Re-reads at most once a minute, so an editor's change appears without a deploy. */
export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();
  const browsable = projects.map(p => {
    const d = getProjectDetail(p.slug);
    return {
      slug: p.slug, title: p.title, town: p.town, province: p.province,
      sector: p.sector, serviceSlugs: p.serviceSlugs, image: p.image,
      client: d?.client, years: d?.years,
    };
  });

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Our projects"
        lede="Schools, housing, a police station, inner-city hostels and an industrial warehouse: our projects show what we build and how we deliver. Filter by sector, service or province to find work like yours."
        image="/lkmd/concrete.jpg"
        video="/video/projects.mp4"
        poster="/posters/projects.jpg"
        position="center 45%"
      />

      {/* ── The projects, with V6's three filters ─────────── */}
      <section style={{ padding: '72px 0 110px' }}>
        <div className="container">
          <ProjectBrowser
            projects={browsable}
            services={services.map(s => ({ value: s.slug, label: s.title }))}
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
