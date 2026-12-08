import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { AGE_GROUP_LABELS, PRODUCTS } from '../../data/products';
import type { Product } from '../../types/product';
import { formatRupiah } from '../../utils/formatCurrency';

interface UniqueColor {
  name: string;
  hex: string;
}

function getUniqueColors(product: Product): UniqueColor[] {
  const seen = new Set<string>();
  const colors: UniqueColor[] = [];

  for (const variant of product.variants) {
    if (!seen.has(variant.colorName)) {
      seen.add(variant.colorName);
      colors.push({
        name: variant.colorName,
        hex: variant.colorHex,
      });
    }
  }

  return colors;
}

function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 180;
}

function GarmentHangerPhoto({
  product,
  selectedColor,
  colorIndex,
  side,
  isExpanded,
}: {
  product: Product;
  selectedColor: UniqueColor;
  colorIndex: number;
  side: 'front' | 'back';
  isExpanded: boolean;
}) {
  const baseImage =
    product.images[colorIndex] ?? product.images[0];
  const secondaryImage =
    product.images[1] ?? product.images[0];
  const activeImage = side === 'front' ? baseImage : secondaryImage;
  const hasDistinctBackImage = product.images.length > 1;

  if (!isExpanded) {
    return (
      <div className="flex w-full flex-col items-center">
        <svg
          viewBox="0 0 64 28"
          className="h-7 w-full overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M32 4 C32 -3, 41 -3, 41 4 C41 9, 32 11, 32 17"
            fill="none"
            stroke="#7A808A"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <rect x="25" y="17" width="14" height="9" rx="4" fill="#B88958" />
        </svg>

        <div className="relative h-48 w-full overflow-hidden rounded-b-xl bg-white shadow-xs ring-1 ring-black/10 dark:ring-white/10 sm:h-60">
          <img
            src={product.images[0]}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full scale-110 object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-r from-black/25 via-transparent to-black/20"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center">
      <svg
        viewBox="0 0 240 46"
        className="h-10 w-full overflow-visible sm:h-11"
        aria-hidden="true"
      >
        <path
          d="M120 4 C120 -4, 131 -4, 131 4 C131 10, 120 12, 120 19"
          fill="none"
          stroke="#7A808A"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M54 39 Q120 13 186 39 Q190 42 186 45 Q120 24 54 45 Q50 42 54 39 Z"
          fill="#C69765"
        />
        <path
          d="M62 39 Q120 17 178 39"
          fill="none"
          stroke="#E4BE92"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative -mt-1 aspect-4/5 w-full overflow-hidden rounded-2xl bg-white shadow-[0_16px_30px_-8px_rgba(45,49,66,0.22)] ring-1 ring-black/10 dark:ring-white/10">
        <img
          src={activeImage}
          alt={`${product.name} - warna ${selectedColor.name}`}
          className={`h-full w-full object-cover transition-all duration-500 ${
            side === 'back' && !hasDistinctBackImage ? 'scale-105 -scale-x-105' : 'scale-100'
          }`}
        />

        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-extrabold text-charcoal shadow-2xs backdrop-blur-xs">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full border border-black/20 dark:border-white/25"
            style={{ backgroundColor: selectedColor.hex }}
          />
          <span>{selectedColor.name}</span>
        </div>
      </div>
    </div>
  );
}

export function InteractiveClosetRack() {
  const rackProducts = PRODUCTS.slice(0, 6);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInspecting, setIsInspecting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');

  useEffect(() => {
    if (isInspecting || isPaused || rackProducts.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % rackProducts.length);
      setSelectedColorIndex(0);
      setViewSide('front');
    }, 3200);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isInspecting, isPaused, rackProducts.length]);

  const activeProduct = rackProducts[activeIndex] ?? rackProducts[0];
  if (!activeProduct) return null;

  const productColors = getUniqueColors(activeProduct);
  const currentColor =
    productColors[selectedColorIndex] ??
    productColors[0] ?? { name: 'Default', hex: '#4DB6AC' };

  const handleSelectGarment = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
      setSelectedColorIndex(0);
      setViewSide('front');
      return;
    }
    setIsInspecting(true);
  };

  const handleExitInspection = () => {
    setIsInspecting(false);
    setViewSide('front');
  };

  return (
    <section
      aria-label="Rak pakaian anak interaktif"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden rounded-3xl border border-cream-dark bg-linear-to-b from-[#F5F5F4] via-[#EFEFEE] to-[#E7E6E4] px-3 py-6 shadow-xs transition-colors duration-300 dark:from-[#1D202B] dark:via-[#181B24] dark:to-[#13161E] sm:px-8 sm:py-9"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold tracking-wider text-charcoal/70 uppercase">
          Koleksi Interaktif
        </span>

        <h2 className="font-display text-sm font-extrabold tracking-[0.22em] text-charcoal uppercase sm:text-base">
          KIDOWEAR
        </h2>

        {isInspecting ? (
          <button
            type="button"
            onClick={handleExitInspection}
            className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-charcoal shadow-2xs transition hover:bg-coral hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Rak</span>
          </button>
        ) : (
          <span className="text-[11px] font-semibold text-charcoal/60">
            {AGE_GROUP_LABELS[activeProduct.ageGroup]}
          </span>
        )}
      </div>

      <div className="relative mx-auto mt-6 flex min-h-72 max-w-4xl items-start justify-center pt-2 sm:min-h-88">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-2.5 right-2 left-2 flex items-center transition-all duration-500 ${
            isInspecting ? 'scale-x-95 opacity-0' : 'opacity-100'
          }`}
        >
          <span className="h-2.5 w-1.5 rounded-full bg-neutral-500" />
          <div className="h-[2px] flex-1 bg-neutral-400/90" />
          <span className="h-2.5 w-1.5 rounded-full bg-neutral-500" />
        </div>

        <div className="relative flex w-full items-start justify-center gap-1.5 sm:gap-3">
          {rackProducts.map((product, idx) => {
            const isActive = idx === activeIndex;
            const colors = getUniqueColors(product);
            const itemColor = isActive
              ? currentColor
              : colors[0] ?? { name: 'Default', hex: '#4DB6AC' };

            if (isInspecting && !isActive) {
              return (
                <div
                  key={product.id}
                  aria-hidden="true"
                  className="pointer-events-none hidden w-8 shrink-0 translate-x-10 scale-90 opacity-45 blur-[2.5px] transition-all duration-500 sm:block sm:w-11"
                >
                  <GarmentHangerPhoto
                    product={product}
                    selectedColor={itemColor}
                    colorIndex={0}
                    side="front"
                    isExpanded={false}
                  />
                </div>
              );
            }

            return (
              <div
                key={product.id}
                className={`relative flex shrink-0 flex-col items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? 'z-20 w-44 sm:w-56'
                    : 'z-10 w-6.5 cursor-pointer opacity-90 hover:opacity-100 sm:w-11'
                }`}
              >
                <button
                  type="button"
                  onMouseEnter={() => {
                    if (
                      !isInspecting &&
                      window.matchMedia('(hover: hover)').matches
                    ) {
                      setActiveIndex(idx);
                      setSelectedColorIndex(0);
                    }
                  }}
                  onClick={() => handleSelectGarment(idx)}
                  aria-label={
                    isActive
                      ? `Inspeksi ${product.name}`
                      : `Pilih ${product.name} di rak`
                  }
                  className="w-full focus:outline-none"
                >
                  <GarmentHangerPhoto
                    product={product}
                    selectedColor={itemColor}
                    colorIndex={isActive ? selectedColorIndex : 0}
                    side={isActive ? viewSide : 'front'}
                    isExpanded={isActive}
                  />
                </button>

                {isActive && isInspecting && (
                  <div
                    key={product.id}
                    className="absolute top-12 -right-5 z-30 flex items-start gap-1.5 sm:-right-10 sm:gap-2"
                  >
                    {productColors.map((variant, vIdx) => {
                      const isColorSelected = vIdx === selectedColorIndex;
                      const darkText = isLightHex(variant.hex);

                      return (
                        <button
                          key={variant.name}
                          type="button"
                          onClick={() => setSelectedColorIndex(vIdx)}
                          style={{
                            animationDelay: `${vIdx * 90}ms`,
                          }}
                          aria-label={`Pilih warna ${variant.name}`}
                          aria-pressed={isColorSelected}
                          className={`animate-tag-drop group flex flex-col items-center transition-transform duration-200 hover:-translate-y-0.5 ${
                            vIdx % 2 === 1 ? 'mt-3' : ''
                          }`}
                        >
                          <span className="h-3.5 w-[1.5px] bg-neutral-400" />
                          <span
                            style={{ backgroundColor: variant.hex }}
                            className={`flex h-15 w-7 flex-col items-center justify-between rounded-sm border px-1 py-1.5 shadow-md transition-all sm:h-17 sm:w-8 ${
                              isColorSelected
                                ? 'scale-105 border-charcoal ring-2 ring-charcoal/25'
                                : 'border-black/15 opacity-85 hover:opacity-100'
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-white/90 ring-1 ring-black/20" />
                            <span
                              className={`[writing-mode:vertical-rl] rotate-180 text-[9px] font-extrabold tracking-wider uppercase ${
                                darkText ? 'text-charcoal' : 'text-white'
                              }`}
                            >
                              {variant.name}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center text-center">
        {!isInspecting ? (
          <>
            <p className="text-xs font-extrabold tracking-wide text-charcoal uppercase sm:text-sm">
              {activeProduct.name}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-charcoal/65">
              {formatRupiah(activeProduct.price)} &bull; Klik baju untuk cek
              warna &amp; galeri foto
            </p>
            <button
              type="button"
              onClick={() => setIsInspecting(true)}
              className="mt-3 rounded-full bg-white px-5 py-2 text-[11px] font-extrabold tracking-widest text-charcoal uppercase shadow-xs ring-1 ring-black/10 transition hover:bg-charcoal hover:text-white dark:ring-white/15 dark:hover:bg-coral dark:hover:text-white"
            >
              Lihat Detail
            </button>

            <div
              className="mt-3.5 flex items-center justify-center gap-1.5"
              role="tablist"
              aria-label="Pilih gantungan pakaian"
            >
              {rackProducts.map((product, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={product.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Tampilkan ${product.name}`}
                    onClick={() => {
                      setActiveIndex(idx);
                      setSelectedColorIndex(0);
                      setViewSide('front');
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'w-5 bg-coral'
                        : 'w-1.5 bg-charcoal/25 hover:bg-charcoal/50'
                    }`}
                  />
                );
              })}
            </div>
          </>
        ) : (
          <div className="animate-page-enter flex flex-col items-center">
            <h3 className="font-display text-base font-extrabold tracking-wide text-charcoal uppercase sm:text-lg">
              {activeProduct.name}
            </h3>
            <p className="mt-0.5 text-xs font-bold text-coral sm:text-sm">
              {formatRupiah(activeProduct.price)} &bull; Warna:{' '}
              {currentColor.name}
            </p>

            <div
              role="group"
              aria-label="Pilih foto tampilan pakaian"
              className="relative mt-3.5 inline-grid grid-cols-2 rounded-full bg-white p-1 shadow-xs ring-1 ring-black/10 dark:ring-white/15"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-charcoal transition-transform duration-300 ease-out dark:bg-coral ${
                  viewSide === 'back'
                    ? 'translate-x-[calc(100%+4px)]'
                    : 'translate-x-0'
                }`}
              />
              <button
                type="button"
                onClick={() => setViewSide('front')}
                className={`relative z-10 px-4 py-1 text-[11px] font-extrabold tracking-wider uppercase transition-colors ${
                  viewSide === 'front' ? 'text-white' : 'text-charcoal/70'
                }`}
              >
                Foto 1
              </button>
              <button
                type="button"
                onClick={() => setViewSide('back')}
                className={`relative z-10 px-4 py-1 text-[11px] font-extrabold tracking-wider uppercase transition-colors ${
                  viewSide === 'back' ? 'text-white' : 'text-charcoal/70'
                }`}
              >
                Foto 2
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                to={`/produk/${activeProduct.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-coral px-5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-coral-dark"
              >
                Pilih Ukuran &amp; Beli
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={handleExitInspection}
                className="rounded-full bg-white px-4 py-2 text-xs font-bold text-charcoal ring-1 ring-black/10 transition hover:bg-cream dark:ring-white/15"
              >
                Kembali ke Rak
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}