import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * The demo store's hero.
 *
 * Four looks live in this one file.
 *
 * · Default — the published hero: the tall suit band, 1600×960, full width
 *   under the nav, pure picture with no text or gradient on it, and the copy
 *   (eyebrow, headline, supporting line, button) on the bone ground below the
 *   band. No parameter is needed to get it.
 *
 * · `?hero=suit2` — the same band, kept as an explicit alias so older links
 *   still land on it.
 *
 * · `?hero=split` — the earlier look: the suit clip in its own 9:16 panel with
 *   the copy beside it on the bone ground. Panel ratio and source ratio match,
 *   so nothing is cropped at any width.
 *
 * · `?hero=dragon` — the dragon cut, a variant for him to look at. Desktop gets
 *   the wide 2560×1096 clip across the full page width with the copy laid over
 *   it; phone gets the vertical cut at its own 9:16 with the copy
 *   below on the bone ground, so the phone needs no scrim at all. Only one
 *   gradient is used on desktop, along the bottom, and it is kept light because
 *   the scene is already dark where the words sit.
 *
 * · 'full-bleed' (parked behind HERO_LAYOUT) — the suit clip stretched across
 *   the full width. It can only show a horizontal slice of a vertical clip, so
 *   it waits for a landscape suit clip; flipping the flag brings it back.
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

/**
 * The dragon cut: a wide clip for desktop, a vertical one for phone. Both are
 * web encodes of the 2560×1096 and 1080×1920 masters — 1600 and 720 wide — so
 * the hero streams in about a megabyte each instead of twenty.
 */
const DRAGON_VIDEO = {
  desktop: '/demo/dragon-desktop-v6.mp4',
  desktopPoster: '/demo/dragon-desktop-frame-v6.jpg',
  phone: '/demo/dragon-phone-v5.mp4',
  phonePoster: '/demo/dragon-phone-frame-v5.jpg',
};

/**
 * The suit film, as a full-width band.
 *
 * The desktop band is the wide cut: 1600×610, him filling the left half, the
 * laptop and the room on the right, one grade across both. The band takes the
 * clip's own ratio so nothing is cropped — at 1440 it is 1425×543, at 1600 it is
 * exactly the file's 1600×610. The phone keeps the vertical suit clip at 9:16.
 */
const SUIT_VIDEO = {
  desktop: '/demo/suit-band.mp4',
  desktopPoster: '/demo/suit-band-frame.jpg',
  phone: '/demo/hero-suit.mp4',
  phonePoster: '/demo/hero-suit-poster.jpg',
};

/**
 * The tall suit band, behind ?hero=suit2: 1600×960, his whole frame on the LEFT
 * 33.75% (540px), the store and laptop on the right 66.25% (1060px). The band is
 * pure picture — no text, no gradient, no overlay — and the copy sits below it
 * on the bone ground.
 *
 * INTERIM: until the 1600×960 clip lands, this points at the 1600×610 band.
 * Swap these two paths for the taller pair and nothing else changes.
 */
const SUIT_TALL_VIDEO = {
  desktop: '/demo/suit-band-960.mp4',
  desktopPoster: '/demo/suit-band-960.jpg',
  phone: '/demo/hero-suit.mp4',
  phonePoster: '/demo/hero-suit-poster.jpg',
};

const SCROLL_TO_PRODUCTS = () => {
  setTimeout(() => {
    document.querySelector('[data-products-section]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
};

export default function DemoHeroVideo({ base }: { base: string }) {
  const [searchParams] = useSearchParams();
  const heroParam = searchParams.get('hero');
  const isDragon = heroParam === 'dragon';
  const isSuit = heroParam === 'suit';
  // The tall suit band is the published hero: no parameter needed. The earlier
  // looks stay reachable behind ?hero=suit, ?hero=dragon and ?hero=split.
  const isSuit2 = heroParam === 'suit2' || heroParam === null || heroParam === '';

  /* ── The tall suit band, behind ?hero=suit2. ──────────────────────────── */
  if (isSuit2) {
    return (
      <section className="w-full" aria-label="Featured promotion">
        {/* Phone: the clip at its own 9:16, copy on the bone ground below. */}
        <div className="lg:hidden">
          <video
            className="block w-full aspect-[9/16] object-cover"
            src={SUIT_TALL_VIDEO.phone}
            poster={SUIT_TALL_VIDEO.phonePoster}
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
                onClick={SCROLL_TO_PRODUCTS}
              >
                Shop new arrivals
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop: pure picture. The band runs the full width at the clip's own
            5:3 ratio — his whole frame on the left 33.75%, the store on the
            right — with no text, no gradient and no overlay on it at all. */}
        <div className="hidden lg:block">
          <video
            className="block w-full aspect-[1600/960] object-cover"
            src={SUIT_TALL_VIDEO.desktop}
            poster={SUIT_TALL_VIDEO.desktopPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="The shop owner in a black suit"
          />
        </div>

        {/* Copy, on the bone ground below the band, left aligned at the page's
            own gutter. Ink on bone, same type as the split hero. */}
        <div className="hidden px-4 py-8 sm:px-6 lg:block lg:px-8 lg:py-12">
          <div className="max-w-xl lg:max-w-[40rem]">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#2b2118]/60" aria-hidden="true" />
              <span className="text-[12px] uppercase tracking-[0.26em] text-[#6e6759]">Just In</span>
            </div>
            <h2 className="mt-6 text-[4rem] leading-[1.02] tracking-[-0.02em] text-[#2b2118]">
              New arrivals, freshly stocked
            </h2>
            <p className="mt-6 text-[16px] leading-relaxed text-[#6e6759]">{SUPPORTING_LINE}</p>
            <div className="mt-10">
              <Link
                to={`${base}?sort=newest`}
                className="inline-flex items-center gap-2 bg-[#2b2118] px-8 py-4 text-base font-semibold text-[#f6f3ee] transition-colors hover:bg-[#3a2d21]"
                onClick={SCROLL_TO_PRODUCTS}
              >
                Shop new arrivals
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ── The suit band, behind ?hero=suit. ────────────────────────────────── */
  if (isSuit) {
    return (
      <section className="w-full" aria-label="Featured promotion">
        {/* Phone: the clip at its own 9:16, copy on the bone ground below. */}
        <div className="lg:hidden">
          <video
            className="block w-full aspect-[9/16] object-cover"
            src={SUIT_VIDEO.phone}
            poster={SUIT_VIDEO.phonePoster}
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
                onClick={SCROLL_TO_PRODUCTS}
              >
                Shop new arrivals
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop: the film across the full width, copy laid over it. */}
        <div className="relative hidden lg:block">
          <video
            className="block w-full aspect-[1600/610] min-h-[420px] max-h-[calc(100vh-4rem)] object-cover"
            src={SUIT_VIDEO.desktop}
            poster={SUIT_VIDEO.desktopPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="The shop owner in a black suit"
          />

          {/* One light wash along the bottom edge, where the words sit. */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0705]/80 via-[#0b0705]/20 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute inset-0 flex items-end">
            <div className="w-full px-6 pb-10 xl:px-10 xl:pb-12">
              <div className="max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#f6f3ee]/70" aria-hidden="true" />
                  <span className="text-[12px] uppercase tracking-[0.26em] text-[#f6f3ee]/85">Just In</span>
                </div>
                <h2 className="mt-5 text-[3rem] leading-[1.03] tracking-[-0.02em] text-[#f6f3ee] xl:text-[3.5rem]">
                  New arrivals, freshly stocked
                </h2>
                <p className="mt-5 text-[17px] leading-relaxed text-[#f6f3ee]/85">{SUPPORTING_LINE}</p>
                <div className="mt-8">
                  <Link
                    to={`${base}?sort=newest`}
                    className="inline-flex items-center gap-2 bg-[#f6f3ee] px-8 py-4 text-base font-semibold text-[#2b2118] transition-colors hover:bg-white"
                    onClick={SCROLL_TO_PRODUCTS}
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

  /* ── The dragon variant, behind ?hero=dragon. ─────────────────────────── */
  if (isDragon) {
    return (
      <section className="w-full" aria-label="Featured promotion">
        {/* Phone: the vertical cut at its own 9:16, copy on the bone ground
            below it — no scrim, nothing over the scene. */}
        <div className="lg:hidden">
          <video
            className="block w-full aspect-[9/16] object-cover"
            src={DRAGON_VIDEO.phone}
            poster={DRAGON_VIDEO.phonePoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="The shop owner in a black suit, a dragon behind him"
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
                onClick={SCROLL_TO_PRODUCTS}
              >
                Shop new arrivals
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop: the wide cut across the full width, copy laid over it. The
            band keeps the clip's own 2.34:1 ratio so the whole scene shows —
            dragon, fire and him — with no side crop. */}
        <div className="relative hidden lg:block">
          <video
            className="block w-full aspect-[2560/1096] min-h-[480px] max-h-[calc(100vh-4rem)] object-cover"
            src={DRAGON_VIDEO.desktop}
            poster={DRAGON_VIDEO.desktopPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="The shop owner in a black suit, a dragon breathing fire behind him"
          />

          {/* One light wash along the bottom edge, where the words sit. The
              scene is already dark there; this only holds the copy. */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0705]/80 via-[#0b0705]/20 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute inset-0 flex items-end">
            <div className="w-full px-6 pb-10 xl:px-10 xl:pb-12">
              <div className="max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-10 bg-[#f6f3ee]/70" aria-hidden="true" />
                  <span className="text-[12px] uppercase tracking-[0.26em] text-[#f6f3ee]/85">Just In</span>
                </div>
                <h2 className="mt-5 text-[3rem] leading-[1.03] tracking-[-0.02em] text-[#f6f3ee] xl:text-[3.5rem]">
                  New arrivals, freshly stocked
                </h2>
                <p className="mt-5 text-[17px] leading-relaxed text-[#f6f3ee]/85">{SUPPORTING_LINE}</p>
                <div className="mt-8">
                  <Link
                    to={`${base}?sort=newest`}
                    className="inline-flex items-center gap-2 bg-[#f6f3ee] px-8 py-4 text-base font-semibold text-[#2b2118] transition-colors hover:bg-white"
                    onClick={SCROLL_TO_PRODUCTS}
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

  /* ── Parked: the full-width suit hero, for a landscape suit clip. ──────── */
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
                onClick={SCROLL_TO_PRODUCTS}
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
                    onClick={SCROLL_TO_PRODUCTS}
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
                onClick={SCROLL_TO_PRODUCTS}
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
