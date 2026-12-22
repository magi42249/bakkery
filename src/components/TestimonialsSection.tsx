import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/bakeryData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const total = TESTIMONIALS.length;

  const getIndex = (offset: number) => (activeIndex + offset + total) % total;

  const visibleItems = [
    { item: TESTIMONIALS[getIndex(-1)], position: 'left' as const },
    { item: TESTIMONIALS[getIndex(0)], position: 'center' as const },
    { item: TESTIMONIALS[getIndex(1)], position: 'right' as const },
  ];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section id="testimonials" className="py-20 lg:py-24 bg-[#FAF3EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-script text-2xl sm:text-3xl text-[#E88F2A] mb-2">
            Testimonial
          </p>
          <h2 className="section-heading-rule font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#2B2825]">
            Our Clients Say
          </h2>
        </div>

        {/* 3-Card Carousel Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {visibleItems.map(({ item, position }) => {
            const isCenter = position === 'center';
            return (
              <article
                key={item.id}
                onClick={() => {
                  if (position === 'left') handlePrev();
                  if (position === 'right') handleNext();
                }}
                className={`p-8 transition-all duration-200 flex flex-col justify-between ${
                  isCenter
                    ? 'bakery-frame-dark bg-[#2B2825] text-white shadow-lg'
                    : 'bg-white border border-[#EADCCB] text-[#5C544C] opacity-75 hover:opacity-100 cursor-pointer hidden lg:flex'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <h3
                        className={`font-display text-xl font-bold uppercase tracking-wide ${
                          isCenter ? 'text-[#E88F2A]' : 'text-[#2B2825]'
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p
                        className={`text-xs mt-1 ${
                          isCenter ? 'text-white/70' : 'text-[#8C7B6B]'
                        }`}
                      >
                        {item.role} · {item.location}
                      </p>
                    </div>
                    <Quote
                      className={`h-7 w-7 shrink-0 ${
                        isCenter ? 'text-[#E88F2A]/80' : 'text-[#E88F2A]/45'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={`text-sm sm:text-[15px] leading-relaxed ${
                      isCenter ? 'text-white/90' : 'text-[#5C544C]'
                    }`}
                  >
                    “{item.quote}”
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t text-xs font-medium flex items-center justify-between ${
                    isCenter
                      ? 'border-white/15 text-white/75'
                      : 'border-[#EADCCB] text-[#8C7B6B]'
                  }`}
                >
                  <span>{item.orderType}</span>
                  <span className="tabular-nums text-[#E88F2A]">
                    {'★'.repeat(item.rating)}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Carousel Navigation */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="h-10 w-10 border border-[#2B2825]/25 hover:border-[#E88F2A] hover:text-[#E88F2A] flex items-center justify-center transition-colors cursor-pointer bg-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View review from ${t.name}`}
                className={`h-3 transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-8 bg-[#E88F2A]'
                    : 'w-3 bg-[#2B2825]/25 hover:bg-[#E88F2A]/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="h-10 w-10 border border-[#2B2825]/25 hover:border-[#E88F2A] hover:text-[#E88F2A] flex items-center justify-center transition-colors cursor-pointer bg-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
