import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface StoryVideoModalProps {
  open: boolean;
  onClose: () => void;
}

export function StoryVideoModal({ open, onClose }: StoryVideoModalProps) {
  const [step, setStep] = useState(0);

  if (!open) return null;

  const chapter = STORY_CHAPTERS[step];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Inside CakeZone Kitchen"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-3xl bg-[#1A1816] text-white shadow-2xl overflow-hidden border border-white/15">
        <div className="flex items-center justify-between px-6 py-4 bg-[#2B2825]">
          <div>
            <p className="font-script text-lg text-[#E88F2A] leading-none">Inside Our Kitchen</p>
            <h2 className="font-display text-xl uppercase tracking-wider text-white mt-1">
              The CakeZone Story
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close kitchen story"
            className="h-9 w-9 flex items-center justify-center text-white/80 hover:text-[#E88F2A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-[16/9] bg-[#121110]">
          <SafeImage
            src={chapter.image}
            alt={chapter.title}
            fallbackLabel={chapter.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-[#E88F2A]">
              {chapter.step} · {chapter.subtitle}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white mt-1">
              {chapter.title}
            </h3>
            <p className="mt-2 text-sm text-white/85 max-w-xl leading-relaxed">
              {chapter.description}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 flex items-center justify-between bg-[#2B2825]">
          <div className="flex items-center gap-2">
            {STORY_CHAPTERS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(idx)}
                className={`px-3 py-1.5 text-xs font-display uppercase tracking-wider transition-colors cursor-pointer ${
                  idx === step
                    ? 'bg-[#E88F2A] text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {item.step}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1 + STORY_CHAPTERS.length) % STORY_CHAPTERS.length)}
              aria-label="Previous chapter"
              className="h-9 w-9 border border-white/20 hover:border-[#E88F2A] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) % STORY_CHAPTERS.length)}
              aria-label="Next chapter"
              className="h-9 w-9 border border-white/20 hover:border-[#E88F2A] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
