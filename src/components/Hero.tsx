import { Play } from 'lucide-react';
import { BAKERY_IMAGES } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOpenVideo: () => void;
  onExploreMenu: () => void;
}

export function Hero({ onOpenVideo, onExploreMenu }: HeroProps) {
  return (
    <section
      id="home"
      className="relative bg-[#121110] text-white overflow-hidden min-h-[540px] lg:min-h-[640px] flex items-center"
    >
      {/* Background Hero Photography */}
      <SafeImage
        src={BAKERY_IMAGES.hero}
        alt="Fresh dark chocolate cupcakes topped with cream frosting, chocolate curls, and red cherries"
        fallbackLabel="CakeZone Artisan Cupcakes"
        className="absolute inset-0 w-full h-full object-cover object-[78%_center] lg:object-right"
      />

      {/* Measured contrast scrim ensuring crisp legibility on left copy */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0E0D0C]/95 via-[#0E0D0C]/75 to-[#0E0D0C]/15"
        aria-hidden="true"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
        <div className="max-w-xl">
          <p className="font-script text-3xl sm:text-4xl text-[#E88F2A] mb-3">
            Magilan
          </p>
          <h1
            className="font-display font-bold uppercase tracking-tight text-white leading-[1.02]"
            style={{ fontSize: 'clamp(3rem, 6.2vw, 5.25rem)' }}
          >
            CakeZone
          </h1>
          <p className="font-display uppercase tracking-wide text-xl sm:text-2xl lg:text-[28px] text-white/95 mt-4 leading-snug">
            The Finest Artisan Cakes in Chennai
          </p>
          <p className="mt-4 text-sm sm:text-base text-white/75 max-w-md leading-relaxed">
            Handcrafted daily with Belgian cocoa, cultured butter, and farm-fresh ingredients for
            birthdays, weddings, and sweet everyday moments.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onExploreMenu}
              className="bakery-frame-subtle inline-flex items-center justify-center bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display font-semibold uppercase tracking-wider text-sm px-9 py-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Read More
            </button>

            <button
              type="button"
              onClick={onOpenVideo}
              className="group inline-flex items-center gap-4 text-white hover:text-[#E88F2A] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E88F2A]"
            >
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#E88F2A] group-hover:scale-105 transition-transform shadow-md">
                <Play className="h-5 w-5 fill-[#E88F2A] ml-0.5" aria-hidden="true" />
              </span>
              <span className="font-sans font-semibold text-base tracking-wide">
                Play Video
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
