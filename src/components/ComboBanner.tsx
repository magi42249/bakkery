import { BAKERY_IMAGES, COMBO_ITEM, formatINR } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface ComboBannerProps {
  onShopCombo: () => void;
  onReadMore: () => void;
}

export function ComboBanner({ onShopCombo, onReadMore }: ComboBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#161412] py-20 lg:py-24 text-white">
      <SafeImage
        src={BAKERY_IMAGES.hero}
        alt="Magilan Celebration Box featuring cake and cherry cupcakes"
        fallbackLabel="Celebration Combo Pack"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#161412]/80 via-[#161412]/70 to-[#161412]/85"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <p className="font-script text-2xl sm:text-3xl text-[#E88F2A] mb-2">
          Special Combo Pack
        </p>
        <h2 className="section-heading-rule font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
          Magilan Cakes
        </h2>
        <p className="mt-7 text-sm sm:text-base text-white/85 leading-relaxed max-w-xl mx-auto">
          Celebrate together with our bestseller <strong className="text-white">{COMBO_ITEM.name}</strong>
          —one full 1 kg Cookies &amp; Cream cake paired with 6 freshly piped Cherry Swirl cupcakes
          for <span className="text-[#E88F2A] font-semibold tabular-nums">{formatINR(COMBO_ITEM.price)}</span>.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onShopCombo}
            className="bakery-frame-subtle bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display font-semibold uppercase tracking-wider text-sm px-9 py-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Shop Now
          </button>
          <button
            type="button"
            onClick={onReadMore}
            className="bakery-frame-dark bg-[#2B2825]/85 hover:bg-[#2B2825] border border-white/60 text-white font-display font-semibold uppercase tracking-wider text-sm px-9 py-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E88F2A]"
          >
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}
