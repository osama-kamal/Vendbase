import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * The demo store's hero.
 *
 * Desktop: his clip runs the full width of the page and the copy is laid over
 * it. The clip is 720×1280, a vertical phone video, so a full-width band can
 * only show a horizontal slice of it — the slice is chosen deliberately, anchored
 * high (objectPosition) to keep his face and the jacket rather than the floor.
 * The copy sits at the bottom, where the clip is darkest, and a soft wash rises
 * from the bottom edge so the words hold at any frame of the loop. No blur, no
 * boxes, no decoration.
 *
 * Phone: unchanged from the layout he approved — the clip at its own 9:16 under
 * the nav, the copy on the bone ground below it. Only desktop changed.
 *
 * Demo store only. Presentation only; the shared carousel still serves every
 * other tenant untouched.
 */

/**
 * One swappable string: the supporting line under the headline. Kept separate
 * so the wording can change without touching the markup.
 */
const SUPPORTING_LINE = 'Suits, shirts and outerwear, made to last.';

const HERO_VIDEO = {
  src: '/demo/hero-suit.mp4',
  poster: '/demo/hero-suit-poster.jpg',
};

export default function DemoHeroVideo({ base }: { base: string }) {
  return (
    <section className="w-full" aria-label="Featured promotion">
      {/* ── Phone: the clip at its own ratio, copy on the bone ground below.
             Unchanged. ─────────────────────────────────────────────────────── */}
      <div className="lg:hidden">
        <video
          className="block w-full aspect-[9/16] object-cover"
          src={HERO_VIDEO.src}
          poster={HERO_VIDEO.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label="The shop owner in a black suit"
        />
        <div className="px-4 py-8 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#2b2118]/60" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#6e6759]">Just In</span>
          </div>
          <h2 className="mt-5 text-[1.75rem] leading-[1.08] tracking-[-0.02em] text-[#2b2118] sm:text-[2.25rem]">
            New arrivals, freshly stocked
          </h2>
          <div className="mt-7">
            <Link
              to={`${base}?sort=newest`}
              className="inline-flex items-center gap-2 bg-[#2b2118] px-6 py-3 text-sm font-semibold text-[#f6f3ee] transition-colors hover:bg-[#3a2d21]"
              onClick={() => {
                setTimeout(() => {
                  document.querySelector('[data-products-section]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
              }}
            >
              Shop new arrivals
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── Desktop: the clip across the full width, copy laid over it. ─────── */}
      <div className="relative hidden lg:block">
        <video
          className="block h-[calc(100vh-4rem)] min-h-[560px] w-full object-cover object-[50%_9%]"
          src={HERO_VIDEO.src}
          poster={HERO_VIDEO.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label="The shop owner in a black suit"
        />

        {/* Readability wash: rises from the bottom edge only, gone by the middle
            of the frame, so the copy holds without hiding the clip. */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14100c]/85 via-[#14100c]/30 to-transparent"
          aria-hidden="true"
        />
        {/* A second wash from the left edge, where the copy sits, so the words
            hold over the lighter part of the frame. */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#14100c]/70 via-[#14100c]/20 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-0 flex items-end">
          <div className="w-full px-6 pb-12 xl:px-10 xl:pb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#f6f3ee]/70" aria-hidden="true" />
                <span className="text-[12px] uppercase tracking-[0.26em] text-[#f6f3ee]/85">Just In</span>
              </div>
              <h2 className="mt-6 text-[3.5rem] leading-[1.03] tracking-[-0.02em] text-[#f6f3ee]">
                New arrivals, freshly stocked
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-[#f6f3ee]/85">{SUPPORTING_LINE}</p>
              <div className="mt-9">
                <Link
                  to={`${base}?sort=newest`}
                  className="inline-flex items-center gap-2 bg-[#f6f3ee] px-8 py-4 text-base font-semibold text-[#2b2118] transition-colors hover:bg-white"
                  onClick={() => {
                    setTimeout(() => {
                      document.querySelector('[data-products-section]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                  }}
                >
                  Shop new arrivals
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
