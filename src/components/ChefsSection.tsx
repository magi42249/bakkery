import { Mail, MessageCircle } from 'lucide-react';
import { MASTER_CHEFS } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

export function ChefsSection() {
  return (
    <section id="chefs" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-script text-2xl sm:text-3xl text-[#E88F2A] mb-2">
            Team Members
          </p>
          <h2 className="section-heading-rule font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#2B2825]">
            Our Master Chefs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MASTER_CHEFS.map((chef) => (
            <article key={chef.id} className="group flex flex-col bg-[#2B2825]">
              {/* Portrait Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE6DF]">
                <SafeImage
                  src={chef.image}
                  alt={`${chef.name}, ${chef.role}`}
                  fallbackLabel={chef.name}
                  className={`w-full h-full object-cover ${chef.imagePosition ?? 'object-top'} transition-transform duration-500 group-hover:scale-105`}
                />
                {/* Subtle Hover Action Overlay */}
                <div className="absolute inset-0 bg-[#1A1816]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-6 text-center text-white">
                  <p className="text-sm font-medium text-[#E88F2A] mb-2">{chef.experience}</p>
                  <p className="text-sm text-white/90 max-w-[220px] leading-relaxed mb-5">
                    {chef.specialty}
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${chef.email}`}
                      aria-label={`Email ${chef.name}`}
                      className="bakery-frame-subtle h-10 w-10 bg-[#E88F2A] hover:bg-[#D17A1A] flex items-center justify-center text-white transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#contact"
                      aria-label={`Contact ${chef.name}`}
                      className="bakery-frame-subtle h-10 w-10 bg-[#E88F2A] hover:bg-[#D17A1A] flex items-center justify-center text-white transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Signature Dark Nameplate */}
              <div className="bakery-frame-dark bg-[#2B2825] text-center py-6 px-5">
                <h3 className="font-display text-xl font-bold uppercase tracking-wider text-[#E88F2A]">
                  {chef.name}
                </h3>
                <p className="mt-1 text-sm text-white/85">{chef.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
