import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * The demo store's hero: his own clip, side by side with the shop's copy.
 *
 * Why a split rather than the carousel: the clip is 720×1280 (9:16). Inside a
 * wide banner the only way to fill the frame is `cover`, which keeps roughly a
 * fifth of the clip's height and cuts his shoulders off as he moves. So the
 * clip gets its own panel at its own aspect ratio — the frame and the source
 * match exactly, so nothing is cropped at any width — and the copy sits beside
 * it on the plain bone ground, with no scrim, blur or gradient.
 *
 * Demo store only. Everything here is presentation; the storefront's own
 * carousel is untouched and still serves every other tenant.
 */

const HERO_VIDEO = {
  src: '/demo/hero-suit.mp4',
  poster: '/demo/hero-suit-poster.jpg',
  /** The clip's own ratio, so the panel can never crop it. */
  ratio: 'aspect-[9/16]',
};

export default function DemoHeroVideo({ base }: { base: string }) {
  return (
    <section className="w-full" aria-label="Featured promotion">
      <div className="storefront-shell grid grid-cols-1 items-center gap-8 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10 lg:py-10">
        {/* Copy. Same words, same order, same button as the carousel slide it
            replaces; the type treatment is the one it had over photography, on
            the bone ground instead, so the ink is the theme's. */}
        <div className="order-2 mx-auto w-full max-w-xl lg:order-1">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#2b2118]/60" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#6e6759]">Just In</span>
          </div>

          <h2 className="mt-5 text-[1.75rem] leading-[1.08] tracking-[-0.02em] text-[#2b2118] sm:text-[2.25rem] lg:text-[2.75rem]">
            New arrivals, freshly stocked
          </h2>

          <div className="mt-8">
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

        {/* The clip's panel. Height is capped so the hero never swallows the
            catalogue below it; width follows from the 9:16 ratio, and the video
            fills its panel exactly — `object-cover` on a 9:16 box holding a 9:16
            source crops nothing. */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <video
            className={`h-[min(58vh,420px)] w-auto max-w-full ${HERO_VIDEO.ratio} bg-[#e1dacc] object-cover lg:h-[min(86vh,780px)]`}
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
        </div>
      </div>
    </section>
  );
}
