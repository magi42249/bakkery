import { ArrowRight } from 'lucide-react';
import { CakeCategory, SERVICE_CARDS } from '../data/bakeryData';

interface ServicesBannerProps {
  onSelectCategory: (cat: CakeCategory) => void;
  onOpenCustomOrder: () => void;
}

export function ServicesBanner({ onSelectCategory, onOpenCustomOrder }: ServicesBannerProps) {
  return (
    <section className="relative bg-charcoal-grain py-20 lg:py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* 3 Signature Amber Framed Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {SERVICE_CARDS.map((card) => (
            <div
              key={card.id}
              className="bakery-frame bg-[#E88F2A] px-8 py-11 text-center flex flex-col items-center justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#2B2825]">
                  {card.title}
                </h3>
                <p className="mt-4 text-sm sm:text-[15px] text-white leading-relaxed">
                  {card.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (card.targetCategory === 'custom') {
                    onOpenCustomOrder();
                  } else {
                    onSelectCategory(card.targetCategory);
                  }
                }}
                className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-[#2B2825] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{card.targetCategory === 'custom' ? 'Request Custom Cake' : 'Read More'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {/* Centered Discount CTA */}
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-white text-balance">
            30% Discount for This Season
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/75">
            Pre-book your birthday or celebration box 48 hours ahead and enjoy flat seasonal savings
            plus chilled delivery inside Chennai.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={onOpenCustomOrder}
              className="bakery-frame-subtle inline-flex items-center justify-center bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display font-semibold uppercase tracking-wider text-sm px-10 py-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
