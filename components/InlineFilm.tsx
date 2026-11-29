'use client';

import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { brand } from '@/lib/brand';

/**
 * A film inside the page, rather than behind a hero.
 *
 * It costs nothing until it is nearly on screen: `preload="none"` means the
 * browser fetches the poster and not a byte of the video, and the source is
 * only attached once an IntersectionObserver says the band is coming into
 * view. A visitor who never scrolls that far never downloads the film, so a
 * second film on a page does not slow the first paint.
 *
 * The poster carries the frame until the video can play, so the block never
 * renders as a black rectangle and nothing shifts when the film arrives.
 */
export default function InlineFilm({
  src,
  poster,
  caption,
}: {
  src: string;
  poster: string;
  caption?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  /*
   * On a phone the film is about 3 MB, and a project page was cut from 5.8 MB
   * to 1.3 MB precisely so it opens on mobile data. Letting it autoplay would
   * hand most of that back. So a narrow screen, a data-saver setting or a
   * reduced-motion preference gets the poster and a play button, and the film
   * is fetched only if it is asked for. Desktop is unchanged.
   *
   * The check runs after mount because all three are client-only reads;
   * guessing during render means a hydration mismatch.
   */
  const [autoplay, setAutoplay] = useState(true);
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const small = window.matchMedia('(max-width: 767px)').matches;
    const saveData = Boolean(nav.connection?.saveData);
    const stillness = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (small || saveData || stillness) setAutoplay(false);
  }, []);

  const play = autoplay || asked;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    // No observer (older browser, odd embed): load it rather than show nothing.
    if (!('IntersectionObserver' in window)) { setNear(true); return; }

    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) { setNear(true); io.disconnect(); }
      },
      { rootMargin: '400px' },   // start fetching just before it is reached
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near || !play) return;
    const el = videoRef.current;
    if (!el) return;
    // Autoplay can be refused — Low Power Mode, data saver, a site setting.
    // The poster stays up in that case, which is a reasonable still.
    el.play().catch(() => {});
  }, [near, play]);

  return (
    <div ref={wrapRef}>
      <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', background: '#0B1730' }}>
        <video
          ref={videoRef}
          src={near && play ? src : undefined}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={caption}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />

        {!play && (
          <button
            type="button"
            onClick={() => setAsked(true)}
            aria-label="Play the film"
            style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(6,24,43,0.28)', border: 'none', cursor: 'pointer',
            }}
          >
            <span
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: brand.color.red, color: '#fff',
                padding: '13px 22px', fontSize: '0.78rem', fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.12em',
              }}
            >
              <Play size={14} strokeWidth={2.6} fill="#fff" />
              Play the film
            </span>
          </button>
        )}
      </div>
      {caption && (
        <p style={{ fontSize: '0.78rem', color: '#8A99A8', marginTop: 12, lineHeight: 1.7 }}>
          {caption}
        </p>
      )}
    </div>
  );
}
