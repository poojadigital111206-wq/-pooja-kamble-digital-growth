import React, {useRef} from 'react';
import {Camera, RefreshCw, Trash2} from 'lucide-react';
import {BRAND_NAME, FOUNDER_ROLE} from '../data/content';

interface FounderPhotoFrameProps {
  photoSrc: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
  variant: 'hero' | 'founder';
}

const MAX_DIMENSION = 1600;

function readAndNormalizePhoto(file: File, callback: (result: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    const result = typeof reader.result === 'string' ? reader.result : '';
    if (!result) return;

    // Only resize if very large so localStorage remains reliable while preserving exact photo identity.
    if (file.size <= 1_400_000) {
      callback(result);
      return;
    }

    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        callback(result);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL('image/jpeg', 0.9));
    };
    img.onerror = () => callback(result);
    img.src = result;
  };
  reader.readAsDataURL(file);
}

export const FounderPhotoFrame: React.FC<FounderPhotoFrameProps> = ({
  photoSrc,
  onPhotoChange,
  variant,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      return;
    }
    readAndNormalizePhoto(file, (dataUrl) => {
      onPhotoChange(dataUrl);
    });
    event.target.value = '';
  };

  const triggerUpload = () => {
    inputRef.current?.click();
  };

  const isHero = variant === 'hero';

  return (
    <div className="w-full h-full flex flex-col">
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileSelect}
        className="hidden"
        aria-label="Pooja Kamble यांचा मूळ फोटो अपलोड करा"
      />

      <div
        className={`relative w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#FCF4FA] via-[#F7ECFA] to-[#EFE0F5] border border-[#E7D4EC] portrait-shadow ${
          isHero
            ? 'aspect-[4/5] sm:aspect-[4/4.6] lg:h-full lg:min-h-[480px] lg:aspect-auto'
            : 'aspect-[4/5] max-w-[440px] mx-auto lg:mx-0'
        }`}
      >
        {/* Subtle inner hairline frame for an editorial business portrait finish */}
        <div className="pointer-events-none absolute inset-3 rounded-[1.45rem] border border-white/75 z-10" />

        {photoSrc ? (
          <>
            <img
              src={photoSrc}
              alt={`${BRAND_NAME} — ${FOUNDER_ROLE}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            {/* Measured scrim at bottom for high-contrast caption legibility */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#240B30]/85 via-[#240B30]/40 to-transparent z-10" />

            <div className="absolute bottom-5 inset-x-5 z-20 flex items-end justify-between gap-3">
              <div className="text-white">
                <p className="text-base sm:text-lg font-semibold leading-tight tracking-tight">
                  {BRAND_NAME}
                </p>
                <p className="text-xs sm:text-[13px] text-white/85 mt-0.5 leading-snug">
                  {FOUNDER_ROLE}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={triggerUpload}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-[#2D1039] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                  title="फोटो बदला"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>बदला</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPhotoChange(null)}
                  className="inline-flex items-center justify-center rounded-full bg-[#240B30]/75 p-1.5 text-white hover:bg-[#240B30] transition-colors cursor-pointer"
                  aria-label="फोटो काढा"
                  title="फोटो काढा"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="relative z-20 flex h-full w-full flex-col items-center justify-between p-7 sm:p-9 text-center">
            <div className="text-xs font-medium text-[#6B21A8] tracking-wide">
              Founder Profile Portrait
            </div>

            <div className="flex flex-col items-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white border border-[#E5CFE9] flex items-center justify-center shadow-sm mb-6">
                <span className="font-display-serif text-4xl sm:text-5xl text-[#6B21A8] tracking-tight">
                  PK
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-[#2D1039] tracking-tight">
                {BRAND_NAME}
              </h3>
              <p className="text-sm text-[#5A4366] mt-1 max-w-[24ch] leading-relaxed">
                {FOUNDER_ROLE}
              </p>

              <p className="text-xs sm:text-[13px] text-[#5A4366] mt-5 max-w-[30ch] leading-relaxed">
                तुमचा मूळ फोटो इथे जोडा — चेहऱ्यात किंवा ओळखीत कोणताही बदल न करता तो Hero आणि Founder दोन्ही विभागांत दिसेल.
              </p>

              <button
                type="button"
                onClick={triggerUpload}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#BE185D] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#9D174D] transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>तुमचा फोटो निवडा</span>
              </button>
            </div>

            <p className="text-[12px] text-[#7A5E87]">
              JPG, PNG किंवा WebP · 100% Original Photo
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
