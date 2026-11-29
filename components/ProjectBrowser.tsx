'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { brand } from '@/lib/brand';

/**
 * The project cards with the filters V6 asks for: "Filter by sector, service
 * or province to find work like yours."
 *
 * Card format, per V6: photo, "[Project] – [Town]", one line of
 * client · province · year (only the parts that are filled in), and
 * "View project →".
 */
export type BrowserProject = {
  slug: string;
  title: string;
  town: string;
  province: string;
  sector: string;
  serviceSlugs: string[];
  image: string;
  client?: string;
  years?: string;
};

type Option = { value: string; label: string };

const ALL = '';

const selectStyle: React.CSSProperties = {
  width: '100%', padding: '12px 14px',
  border: '1px solid var(--line)', borderRadius: 2,
  background: '#fff', fontFamily: 'inherit', fontSize: '0.9rem', color: 'var(--ink)',
};

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: '0.68rem', fontWeight: 700,
  textTransform: 'uppercase', letterSpacing: '0.13em',
  color: '#5C6B7A', marginBottom: 8,
};

function unique(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean)));
}

export default function ProjectBrowser({
  projects,
  services,
}: {
  projects: BrowserProject[];
  /** Service slug → title, in menu order. */
  services: Option[];
}) {
  const [sector, setSector] = useState(ALL);
  const [service, setService] = useState(ALL);
  const [province, setProvince] = useState(ALL);

  const sectors = useMemo(() => unique(projects.map(p => p.sector)), [projects]);
  const provinces = useMemo(() => unique(projects.map(p => p.province)), [projects]);
  // Only offer services that at least one project carries.
  const serviceOptions = useMemo(
    () => services.filter(s => projects.some(p => p.serviceSlugs.includes(s.value))),
    [projects, services],
  );

  const shown = projects.filter(p =>
    (sector === ALL || p.sector === sector)
    && (service === ALL || p.serviceSlugs.includes(service))
    && (province === ALL || p.province === province),
  );

  const filtered = sector !== ALL || service !== ALL || province !== ALL;

  return (
    <>
      <div
        className="proj-filters"
        style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr)) auto',
          gap: 14, alignItems: 'end', marginBottom: 36,
        }}
      >
        <div>
          <label htmlFor="filter-sector" style={labelStyle}>Sector</label>
          <select id="filter-sector" value={sector} onChange={e => setSector(e.target.value)} style={selectStyle}>
            <option value={ALL}>All sectors</option>
            {sectors.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="filter-service" style={labelStyle}>Service</label>
          <select id="filter-service" value={service} onChange={e => setService(e.target.value)} style={selectStyle}>
            <option value={ALL}>All services</option>
            {serviceOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="filter-province" style={labelStyle}>Province</label>
          <select id="filter-province" value={province} onChange={e => setProvince(e.target.value)} style={selectStyle}>
            <option value={ALL}>All provinces</option>
            {provinces.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <button
          type="button"
          className="btn btn-outline"
          disabled={!filtered}
          onClick={() => { setSector(ALL); setService(ALL); setProvince(ALL); }}
          style={{ opacity: filtered ? 1 : 0.45 }}
        >
          Clear filters
        </button>
      </div>

      <p aria-live="polite" style={{ fontSize: '0.85rem', color: '#5C6B7A', marginBottom: 18 }}>
        {shown.length === projects.length
          ? `Showing all ${projects.length} projects`
          : `Showing ${shown.length} of ${projects.length} projects`}
      </p>

      {shown.length === 0 ? (
        <p style={{ padding: '40px 0', color: '#5C6B7A' }}>
          No projects match those filters yet. Clear a filter to see more of our work.
        </p>
      ) : (
        <div
          className="proj-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}
        >
          {shown.map(p => {
            const line = [p.client, p.province, p.years].filter(Boolean).join(' · ');
            return (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                style={{ textDecoration: 'none', display: 'block', height: '100%' }}
              >
                <article style={{ background: brand.color.concrete, height: '100%' }}>
                  <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={`${p.title} – ${p.town}`}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <span
                      aria-hidden
                      style={{ position: 'absolute', left: 0, top: 0, width: 5, height: 64, background: brand.color.red }}
                    />
                  </div>

                  <div style={{ padding: '28px 26px 32px' }}>
                    <p
                      style={{
                        fontSize: '0.66rem', fontWeight: 700, textTransform: 'uppercase',
                        letterSpacing: '0.13em', color: brand.color.red, marginBottom: 12,
                      }}
                    >
                      {p.sector}
                    </p>
                    <h2 style={{ fontSize: '1.12rem', marginBottom: 10, lineHeight: 1.3 }}>
                      {p.title} – {p.town}
                    </h2>
                    {line && (
                      <p style={{ fontSize: '0.84rem', color: '#5C6B7A', marginBottom: 16 }}>{line}</p>
                    )}
                    <span
                      style={{
                        fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase',
                        letterSpacing: '0.11em', color: brand.color.red,
                      }}
                    >
                      View project →
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) { .proj-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 620px)  { .proj-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 760px)  { .proj-filters { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
