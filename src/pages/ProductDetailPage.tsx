import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  AGE_GROUP_LABELS,
  CATEGORY_LABELS,
  PRODUCTS,
} from '../data/products';
import { formatRupiah } from '../utils/formatCurrency';
import { useCart } from '../context/CartContext';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem } = useCart();

  const product = PRODUCTS.find((item) => item.slug === slug);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const { uniqueColors, uniqueSizes } = useMemo(() => {
    if (!product) return { uniqueColors: [], uniqueSizes: [] };
    const colorMap = new Map<string, string>();
    const sizeSet = new Set<string>();
    product.variants.forEach((v) => {
      colorMap.set(v.colorName, v.colorHex);
      sizeSet.add(v.size);
    });
    return {
      uniqueColors: Array.from(colorMap.entries()),
      uniqueSizes: Array.from(sizeSet),
    };
  }, [product]);

  if (!product) {
    return (
      <div className="rounded-3xl border border-cream-dark bg-white p-10 text-center">
        <h1 className="text-2xl font-extrabold text-charcoal">
          Produk tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-charcoal/70">
          Tautan produk mungkin sudah berubah atau tidak tersedia.
        </p>
        <Link
          to="/katalog"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const matchedVariant = product.variants.find(
    (v) => v.colorName === selectedColor && v.size === selectedSize
  );

  const canAddToCart = Boolean(matchedVariant && matchedVariant.inStock);

  const isSizeAvailableForColor = (size: string) => {
    if (!selectedColor) {
      return product.variants.some((v) => v.size === size && v.inStock);
    }
    return product.variants.some(
      (v) => v.colorName === selectedColor && v.size === size && v.inStock
    );
  };

  const handleAddToCart = () => {
    if (!matchedVariant || !matchedVariant.inStock) return;

    addItem(
      {
        variantId: matchedVariant.id,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0],
        colorName: matchedVariant.colorName,
        size: matchedVariant.size,
      },
      quantity
    );

    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  return (
    <div>
      <Link
        to="/katalog"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-charcoal/75 hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Kembali ke Katalog
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-6">
          <div className="aspect-4/5 overflow-hidden rounded-3xl border border-cream-dark bg-white">
            <img
              src={product.images[activeImageIndex] ?? product.images[0]}
              alt={`${product.name} tampilan ${activeImageIndex + 1}`}
              className="h-full w-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`Lihat foto ${idx + 1}`}
                  className={`aspect-4/5 w-20 overflow-hidden rounded-xl border-2 transition ${
                    activeImageIndex === idx
                      ? 'border-coral'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-mint-light px-3 py-1 text-xs font-bold text-charcoal">
                {AGE_GROUP_LABELS[product.ageGroup]}
              </span>
              <span className="rounded-full bg-cream-dark/70 px-3 py-1 text-xs font-semibold text-charcoal">
                {CATEGORY_LABELS[product.category]}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold text-charcoal sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-2 font-display text-2xl font-extrabold text-coral sm:text-3xl">
              {formatRupiah(product.price)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              {product.description}
            </p>
          </div>

          <div className="border-t border-cream-dark pt-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-charcoal">
                Pilih Warna:{' '}
                <span className="font-normal text-charcoal/75">
                  {selectedColor || 'Belum dipilih'}
                </span>
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {uniqueColors.map(([colorName, colorHex]) => {
                const active = selectedColor === colorName;
                return (
                  <button
                    key={colorName}
                    type="button"
                    onClick={() => setSelectedColor(colorName)}
                    className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-2 text-xs font-bold transition ${
                      active
                        ? 'border-coral bg-[#FDECE9] text-charcoal'
                        : 'border-cream-dark bg-white text-charcoal hover:border-charcoal/40'
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-black/15"
                      style={{ backgroundColor: colorHex }}
                    />
                    {colorName}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-charcoal">
                Pilih Ukuran:{' '}
                <span className="font-normal text-charcoal/75">
                  {selectedSize || 'Belum dipilih'}
                </span>
              </span>
              <Link
                to="/panduan-ukuran"
                className="inline-flex items-center gap-1 text-xs font-bold text-mint hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                Panduan Ukuran
              </Link>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-2">
              {uniqueSizes.map((size) => {
                const active = selectedSize === size;
                const available = isSizeAvailableForColor(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-16 rounded-xl border-2 px-3.5 py-2 text-xs font-bold transition ${
                      active
                        ? 'border-mint bg-mint text-white'
                        : available
                        ? 'border-cream-dark bg-white text-charcoal hover:border-mint'
                        : 'border-cream-dark/60 bg-cream text-charcoal/40 line-through'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {selectedColor && selectedSize && matchedVariant && !matchedVariant.inStock && (
              <p className="mt-2 text-xs font-semibold text-coral-dark">
                Stok simulasi untuk warna {selectedColor} ukuran {selectedSize} sedang kosong. Silakan pilih kombinasi lain.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-cream-dark pt-5">
            <div className="flex items-center rounded-full border border-cream-dark bg-white p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Kurangi jumlah"
                className="rounded-full p-2 text-charcoal hover:bg-cream"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-9 text-center text-sm font-bold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Tambah jumlah"
                className="rounded-full p-2 text-charcoal hover:bg-cream"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!canAddToCart}
              onClick={handleAddToCart}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition ${
                addedFeedback
                  ? 'bg-mint text-white'
                  : canAddToCart
                  ? 'bg-coral text-white shadow-xs hover:bg-coral-dark'
                  : 'cursor-not-allowed bg-cream-dark text-charcoal/45'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Ditambahkan ke Keranjang
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  {!selectedColor || !selectedSize
                    ? 'Pilih Warna & Ukuran'
                    : canAddToCart
                    ? 'Tambah ke Keranjang'
                    : 'Varian Tidak Tersedia'}
                </>
              )}
            </button>
          </div>

          <div className="space-y-4 rounded-2xl border border-cream-dark bg-white p-5">
            <div>
              <h2 className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-charcoal uppercase">
                <Sparkles className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
                Komposisi Bahan
              </h2>
              <p className="mt-1 text-sm text-charcoal/80">{product.material}</p>
            </div>

            <div className="border-t border-cream-dark pt-3.5">
              <h2 className="text-xs font-extrabold tracking-wide text-charcoal uppercase">
                Petunjuk Perawatan
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-charcoal/80">
                {product.careInstructions.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}