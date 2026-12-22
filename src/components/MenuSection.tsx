import { Check, Plus } from 'lucide-react';
import { CakeCategory, CakeItem, MENU_ITEMS, formatINR } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  activeCategory: CakeCategory;
  onCategoryChange: (cat: CakeCategory) => void;
  onAddToCart: (item: CakeItem) => void;
  recentlyAddedId: string | null;
}

const TABS: { id: CakeCategory; label: string }[] = [
  { id: 'birthday', label: 'Birthday' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'custom', label: 'Custom' },
];

export function MenuSection({
  activeCategory,
  onCategoryChange,
  onAddToCart,
  recentlyAddedId,
}: MenuSectionProps) {
  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-script text-2xl sm:text-3xl text-[#E88F2A] mb-2">
            Menu &amp; Pricing
          </p>
          <h2 className="section-heading-rule font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#2B2825]">
            Explore Our Cakes
          </h2>
        </div>

        {/* Classic Dark Framed Tab Selector */}
        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Cake categories"
            className="bakery-frame-dark inline-flex items-center bg-[#2B2825] p-2.5 gap-1"
          >
            {TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`font-display uppercase tracking-wider text-sm sm:text-base font-medium px-6 sm:px-9 py-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E88F2A] ${
                    isActive
                      ? 'bg-[#E88F2A] text-white'
                      : 'text-white/85 hover:text-[#E88F2A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column CakeZone Classic Menu Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredItems.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            return (
              <article
                key={item.id}
                className="flex flex-col sm:flex-row bg-[#FAF3EB] border border-[#EADCCB] hover:border-[#E88F2A]/60 transition-colors overflow-hidden"
              >
                {/* Thumbnail & Dark Price Strip */}
                <div className="sm:w-[152px] shrink-0 flex flex-row sm:flex-col bg-[#2B2825]">
                  <div className="w-[120px] sm:w-full h-[108px] sm:h-[112px] overflow-hidden shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'} transition-transform duration-300 hover:scale-105`}
                    />
                  </div>
                  <div className="flex-1 sm:flex-none flex items-center justify-center bg-[#2B2825] text-[#E88F2A] font-display text-xl font-bold tracking-wide py-2.5 px-3 tabular-nums">
                    {formatINR(item.price)}
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 p-5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-wide text-[#2B2825] leading-snug">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs text-[#8C7B6B] font-medium mt-0.5">{item.weight}</p>
                    <p className="mt-2 text-sm text-[#5C544C] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className={`inline-flex items-center gap-1.5 font-display text-xs sm:text-sm font-semibold uppercase tracking-wider px-4 py-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E88F2A] ${
                        isAdded
                          ? 'bg-[#2B2825] text-[#E88F2A]'
                          : 'bg-[#E88F2A] hover:bg-[#D17A1A] text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
