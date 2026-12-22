import { Award, CheckCircle2, Heart, Layers, Users } from 'lucide-react';
import { BAKERY_IMAGES, BAKERY_STATS } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

const STAT_ICONS = {
  experience: Award,
  bakers: Users,
  orders: Layers,
  clients: CheckCircle2,
};

export function AboutStats() {
  return (
    <>
      {/* About Us Section */}
      <section id="about" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Section Title */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-script text-2xl sm:text-3xl text-[#E88F2A] mb-2">
              About Us
            </p>
            <h2 className="section-heading-rule font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#2B2825]">
              Welcome to CakeZone
            </h2>
          </div>

          {/* 2-Column Balanced Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 min-h-[340px] sm:min-h-[420px] lg:min-h-0 overflow-hidden bg-[#F4F1EE]">
              <SafeImage
                src={BAKERY_IMAGES.about}
                alt="Handcrafted dark chocolate cookies and cream layer cake"
                fallbackLabel="Artisan Chocolate Layer Cake"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2B2825] leading-snug">
                Small-batch patisserie crafted fresh every morning since 2008.
              </h3>
              <p className="mt-5 text-[#5C544C] text-base leading-relaxed max-w-2xl">
                At CakeZone, every sponge is mixed from scratch using unbleached flour, real dairy
                cream, and 70% dark Belgian chocolate—never artificial premixes or heavy shortening.
                Whether you are celebrating a milestone birthday, an intimate wedding, or a quiet
                Sunday evening, our bakers craft cakes that taste as extraordinary as they look.
              </p>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex flex-col items-start">
                  <div className="bakery-frame-subtle h-20 w-20 bg-[#E88F2A] flex items-center justify-center text-white mb-5">
                    <Heart className="h-7 w-7 fill-white" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-xl font-bold uppercase tracking-wide text-[#2B2825]">
                    100% Fresh
                  </h4>
                  <p className="mt-2 text-sm text-[#5C544C] leading-relaxed">
                    Baked to order daily with pure butter, natural fruit compotes, and zero
                    preservatives. Dedicated eggless recipes available.
                  </p>
                </div>

                <div className="flex flex-col items-start">
                  <div className="bakery-frame-subtle h-20 w-20 bg-[#E88F2A] flex items-center justify-center text-white mb-5">
                    <Award className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-xl font-bold uppercase tracking-wide text-[#2B2825]">
                    Award Winning
                  </h4>
                  <p className="mt-2 text-sm text-[#5C544C] leading-relaxed">
                    Recognized as Chennai’s favorite neighborhood artisan cake studio three years
                    running by local food lovers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Dark Stats Band */}
      <section aria-label="Bakery Milestones" className="bg-charcoal-grain py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {BAKERY_STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.id as keyof typeof STAT_ICONS] ?? Award;
              return (
                <div key={stat.id} className="flex items-center gap-5">
                  <div className="bakery-frame-subtle h-16 w-16 bg-[#E88F2A] flex items-center justify-center text-white shrink-0">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-display text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#E88F2A]">
                      {stat.label}
                    </div>
                    <div className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums mt-0.5 leading-none">
                      {stat.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
