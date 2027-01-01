import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * The demo store's hero: his own clip, full bleed, with the shop's copy beside it.
 *
 * Why this shape:
 *   · The clip is 720×1280 (9:16). Inside a wide banner the only way to fill the
 *     frame is `cover`, which keeps about a fifth of the clip's height and cuts
 *     his shoulders off as he moves. So the clip keeps its own ratio in a panel
 *     of its own — panel ratio and source ratio match exactly, so nothing is
 *     cropped at any width.
 *   · He asked for no edges: the panel runs flush to the viewport edge, with no
 *     border, radius, shadow, scrim or padding around it, and on a phone it is
 *     the full screen width.
 *   · The copy sits on the plain bone ground at the page's own gutter, in the
 *     theme's ink. No blur, no gradient, no decoration.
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
