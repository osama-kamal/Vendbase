import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * The demo store's hero.
 *
 * Two layouts live in this one file, chosen by HERO_LAYOUT below.
 *
 * · 'split' — the layout he approved, and the one that is live: the clip in its
 *   own panel with the copy beside it on the bone ground. The clip is 720×1280
 *   (9:16) and the panel matches that ratio exactly, so nothing is cropped at
 *   any width, on desktop or on a phone.
 *
 * · 'full-bleed' — the desktop-only variant built for the full-width request:
 *   the clip across the whole page width with the copy laid over it, plus two
 *   soft washes so the words hold at any frame. It is parked here, not deleted.
 *   Across 1425px of width only about a quarter of a vertical clip's height
 *   fits, so it can show his head or his body, not both; it is waiting for the
 *   landscape hero clip, at which point flipping HERO_LAYOUT brings the
 *   full-width hero back. The phone layout is identical in both variants.
 *
 * Demo store only. Presentation only; the shared carousel still serves every
 * other tenant untouched.
 */

/**
 * 'split' | 'full-bleed'. Declared as a plain string so both branches stay
 * compilable and neither is narrowed away.
 */
const HERO_LAYOUT: string = 'split';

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
  /* ── Parked: the full-width desktop hero, for the landscape clip. ───────── */
  if (HERO_LAYOUT === 'full-bleed') {
    return (
      <section className="w-full" aria-label="Featured promotion">
        {/* Phone: the clip at its own ratio, copy on the bone ground below. */}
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

        {/* Desktop: the clip across the full width, copy laid over it. */}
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

          {/* Readability wash: rises from the bottom edge only, gone by the
              middle of the frame, so the copy holds without hiding the clip. */}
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

  /* ── Live: the split layout he approved. ──────────────────────────────── */
  return (
    <section className="w-full" aria-label="Featured promotion">
      <div className="flex w-full flex-col lg:flex-row lg:items-stretch">
        {/* The clip. Full screen width on a phone (9:16, so its height follows),
            and on desktop a full-height column flush to the right edge of the
            viewport, width following from the same 9:16 ratio. */}
        <video
          className="block w-full aspect-[9/16] shrink-0 object-cover lg:order-2 lg:h-[min(92vh,900px)] lg:w-auto"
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

        {/* Copy. Same words, same order, same link as the carousel slide it
            replaces, on the bone ground instead of over photography. */}
        <div className="order-2 flex flex-1 items-center px-4 py-8 sm:px-6 lg:order-1 lg:px-8 lg:py-12">
          <div className="max-w-xl lg:max-w-[40rem]">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#2b2118]/60" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#6e6759] lg:text-[12px]">Just In</span>
            </div>

            <h2 className="mt-5 text-[1.75rem] leading-[1.08] tracking-[-0.02em] text-[#2b2118] sm:text-[2.25rem] lg:mt-6 lg:text-[4rem] lg:leading-[1.02]">
              New arrivals, freshly stocked
            </h2>

            {/* Supporting line. Smaller than the headline, lighter than the
                button, in the theme's muted ink. */}
            <p className="mt-6 hidden text-[16px] leading-relaxed text-[#6e6759] lg:block">
              {SUPPORTING_LINE}
            </p>

            <div className="mt-8 lg:mt-10">
              <Link
                to={`${base}?sort=newest`}
                className="inline-flex items-center gap-2 bg-[#2b2118] px-6 py-3 text-sm font-semibold text-[#f6f3ee] transition-colors hover:bg-[#3a2d21] lg:px-8 lg:py-4 lg:text-base"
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
    </section>
  );
}
