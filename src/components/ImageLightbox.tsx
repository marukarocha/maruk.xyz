import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, X } from 'lucide-react';

export type LightboxImage = {
  src: string;
  caption?: string;
};

type ImageLightboxProps = {
  images: LightboxImage[];
  startIndex?: number;
  onClose: () => void;
  theme?: 'dark' | 'light';
};

export const ImageLightbox = ({
  images,
  startIndex = 0,
  onClose,
  theme = 'dark',
}: ImageLightboxProps) => {
  const [index, setIndex] = useState(startIndex);
  const [zoomed, setZoomed] = useState(true);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isLight = theme === 'light';

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    setIndex(startIndex);
    setZoomed(true);
  }, [startIndex]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        setIndex((current) => (current + 1) % images.length);
        setZoomed(true);
      }
      if (event.key === 'ArrowLeft') {
        setIndex((current) => (current - 1 + images.length) % images.length);
        setZoomed(true);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [images.length, onClose]);

  const current = images[index];

  const focusRing = isLight
    ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6]'
    : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7E82E] focus-visible:ring-offset-4 focus-visible:ring-offset-black';

  return (
    <div
      className={`fixed inset-0 z-[120] flex flex-col ${isLight ? 'bg-[#F3EFE6] text-[#171714]' : 'bg-black/95 text-white'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de imagens"
      onClick={onClose}
    >
      <div
        className={`flex shrink-0 items-center justify-between gap-4 border-b px-4 py-3 ${
          isLight ? 'border-[#171714]/15' : 'border-white/10'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <p
          className={`font-mono text-[0.62rem] uppercase tracking-[0.18em] ${
            isLight ? 'text-[#171714]/60' : 'text-white/50'
          }`}
        >
          {current?.caption ?? 'imagem'} · {index + 1}/{images.length}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((value) => !value)}
            className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] transition-colors ${focusRing} ${
              isLight
                ? 'border-[#171714]/20 text-[#171714]/65 hover:border-[#171714] hover:text-[#171714]'
                : 'border-white/15 text-white/60 hover:border-[#B7E82E] hover:text-[#B7E82E]'
            }`}
          >
            {zoomed ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            {zoomed ? 'Ajustar' : 'Zoom'}
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar galeria"
            className={`border p-1.5 transition-colors ${focusRing} ${
              isLight
                ? 'border-[#171714]/20 text-[#171714]/65 hover:border-[#171714] hover:text-[#171714]'
                : 'border-white/15 text-white/60 hover:border-[#B7E82E] hover:text-[#B7E82E]'
            }`}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div
        className="flex-1 overflow-auto p-3 sm:p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={current?.src}
          alt={current?.caption ?? ''}
          onClick={() => setZoomed((value) => !value)}
          className={
            zoomed
              ? `mx-auto block max-w-none cursor-zoom-out ${isLight ? 'bg-white' : ''}`
              : `mx-auto block max-h-[calc(100vh-90px)] max-w-full cursor-zoom-in object-contain ${
                  isLight ? 'bg-white' : ''
                }`
          }
        />
      </div>
    </div>
  );
};
