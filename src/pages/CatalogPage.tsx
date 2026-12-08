import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  AGE_GROUP_LABELS,
  CATEGORY_LABELS,
  PRODUCTS,
} from '../data/products';
import type { AgeGroup, ClothingCategory } from '../types/product';
import { ProductCard } from '../components/product/ProductCard';

const PRICE_RANGES = [
  { id: 'all', label: 'Semua Harga' },
  { id: 'under-100k', label: 'Di bawah Rp100.000' },
  { id: '100k-140k', label: 'Rp100.000 – Rp140.000' },
  { id: 'above-140k', label: 'Di atas Rp140.000' },
];

const SORT_OPTIONS = [
  { id: 'featured', label: 'Rekomendasi' },
  { id: 'price-asc', label: 'Harga: Terendah' },
  { id: 'price-desc', label: 'Harga: Tertinggi' },
  { id: 'name-asc', label: 'Nama: A – Z' },
];

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const query = searchParams.get('q') ?? '';
  const selectedAge = searchParams.get('usia') ?? '';
  const selectedCategory = searchParams.get('kategori') ?? '';
  const selectedSize = searchParams.get('ukuran') ?? '';
  const selectedColor = searchParams.get('warna') ?? '';
  const selectedPrice = searchParams.get('harga') ?? 'all';
  const sortBy = searchParams.get('urut') ?? 'featured';

  const { allSizes, allColors } = useMemo(() => {
    const sizesSet = new Set<string>();
    const colorsMap = new Map<string, string>();
    PRODUCTS.forEach((p) => {
      p.variants.forEach((v) => {
        sizesSet.add(v.size);
        colorsMap.set(v.colorName, v.colorHex);
      });
    });
    return {
      allSizes: Array.from(sizesSet),
      allColors: Array.from(colorsMap.entries()),
    };
  }, []);

  const updateFilter = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === 'featured') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const resetAllFilters = () => {
    setSearchParams({});
  };

  const activeFilterCount = [
    query,
    selectedAge,
    selectedCategory,
    selectedSize,
    selectedColor,
    selectedPrice !== 'all' ? selectedPrice : '',
  ].filter(Boolean).length;

  // Terapkan filter gabungan & pengurutan
  const filteredProducts = useMemo(() => {
    const result = PRODUCTS.filter((product) => {
      if (
        query &&
        !product.name.toLowerCase().includes(query.toLowerCase().trim())
      ) {
        return false;
      }
      if (selectedAge && product.ageGroup !== selectedAge) {
        return false;
      }
      if (selectedCategory && product.category !== selectedCategory) {
        return false;
      }
      if (
        selectedSize &&
        !product.variants.some((v) => v.size === selectedSize && v.inStock)
      ) {
        return false;
      }
      if (
        selectedColor &&
        !product.variants.some(
          (v) => v.colorName === selectedColor && v.inStock
        )
      ) {
        return false;
      }
      if (selectedPrice === 'under-100k' && product.price >= 100000) {
        return false;
      }
      if (
        selectedPrice === '100k-140k' &&
        (product.price < 100000 || product.price > 140000)
      ) {
        return false;
      }
      if (selectedPrice === 'above-140k' && product.price <= 140000) {
        return false;
      }
      return true;
    });

    return [...result].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name, 'id');
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [
    query,
    selectedAge,
    selectedCategory,
    selectedSize,
    selectedColor,
    selectedPrice,
    sortBy,
  ]);

  const filterControls = (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="catalog-search"
          className="block text-xs font-bold tracking-wide text-charcoal uppercase"
        >
          Cari Produk
        </label>
        <div className="relative mt-2">
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(e) => updateFilter('q', e.target.value)}
            placeholder="Misal: piyama, jaket..."
            className="w-full rounded-xl border border-cream-dark bg-cream py-2 pr-9 pl-3.5 text-sm focus:border-mint focus:bg-white focus:outline-none"
          />
          <Search
            className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-charcoal/50"
            aria-hidden="true"
          />
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold tracking-wide text-charcoal uppercase">
          Rentang Usia
        </h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(Object.keys(AGE_GROUP_LABELS) as AgeGroup[]).map((ageKey) => {
            const active = selectedAge === ageKey;
            return (
              <button
                key={ageKey}
                type="button"
                onClick={() => updateFilter('usia', active ? '' : ageKey)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-coral text-white'
                    : 'bg-cream text-charcoal hover:bg-cream-dark'
                }`}
              >
                {AGE_GROUP_LABELS[ageKey]}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold tracking-wide text-charcoal uppercase">
          Jenis Pakaian
        </h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(Object.keys(CATEGORY_LABELS) as ClothingCategory[]).map(
            (catKey) => {
              const active = selectedCategory === catKey;
              return (
                <button
                  key={catKey}
                  type="button"
                  onClick={() =>
                    updateFilter('kategori', active ? '' : catKey)
                  }
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-coral text-white'
                      : 'bg-cream text-charcoal hover:bg-cream-dark'
                  }`}
                >
                  {CATEGORY_LABELS[catKey]}
                </button>
              );
            }
          )}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold tracking-wide text-charcoal uppercase">
          Ukuran Tersedia
        </h3>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {allSizes.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => updateFilter('ukuran', active ? '' : size)}
                className={`rounded-lg border py-1.5 text-xs font-bold transition ${
                  active
                    ? 'border-mint bg-mint text-white'
                    : 'border-cream-dark bg-white text-charcoal hover:border-mint'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold tracking-wide text-charcoal uppercase">
          Warna
        </h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {allColors.map(([colorName, colorHex]) => {
            const active = selectedColor === colorName;
            return (
              <button
                key={colorName}
                type="button"
                onClick={() =>
                  updateFilter('warna', active ? '' : colorName)
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? 'border-charcoal bg-charcoal text-white'
                    : 'border-cream-dark bg-white text-charcoal hover:border-charcoal/40'
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/15"
                  style={{ backgroundColor: colorHex }}
                />
                {colorName}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="price-filter"
          className="block text-xs font-bold tracking-wide text-charcoal uppercase"
        >
          Rentang Harga
        </label>
        <select
          id="price-filter"
          value={selectedPrice}
          onChange={(e) => updateFilter('harga', e.target.value)}
          className="mt-2 w-full rounded-xl border border-cream-dark bg-cream px-3 py-2 text-sm font-medium text-charcoal focus:border-mint focus:bg-white focus:outline-none"
        >
          {PRICE_RANGES.map((range) => (
            <option key={range.id} value={range.id}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-coral/40 bg-[#FDECE9] py-2.5 text-xs font-bold text-coral-dark transition hover:bg-coral hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Semua Filter ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 border-b border-cream-dark pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-charcoal sm:text-3xl">
            Katalog Pakaian Anak
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Menampilkan <strong className="text-charcoal">{filteredProducts.length}</strong> dari{' '}
            {PRODUCTS.length} produk
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-cream-dark bg-white px-3.5 py-2 text-sm font-bold text-charcoal lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-coral" aria-hidden="true" />
            Filter
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-coral px-1.5 py-0.5 text-xs text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="sr-only">
              Urutkan produk
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => updateFilter('urut', e.target.value)}
              className="rounded-xl border border-cream-dark bg-white px-3.5 py-2 text-sm font-semibold text-charcoal focus:border-mint focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <aside
          aria-label="Filter katalog"
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-22 rounded-2xl border border-cream-dark bg-white p-5">
            <div className="mb-4 flex items-center gap-2 border-b border-cream-dark pb-3">
              <Filter className="h-4 w-4 text-coral" aria-hidden="true" />
              <h2 className="text-sm font-extrabold text-charcoal">
                Saring Produk
              </h2>
            </div>
            {filterControls}
          </div>
        </aside>

        {mobileFilterOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end bg-charcoal/50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter produk"
          >
            <div className="flex h-full w-full max-w-xs flex-col bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-cream-dark pb-3">
                <h2 className="text-base font-extrabold text-charcoal">
                  Saring Produk
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Tutup panel filter"
                  className="rounded-lg p-1.5 text-charcoal hover:bg-cream"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 flex-1 overflow-y-auto pr-1">
                {filterControls}
              </div>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="mt-4 w-full rounded-xl bg-coral py-3 text-sm font-bold text-white"
              >
                Tampilkan {filteredProducts.length} Produk
              </button>
            </div>
          </div>
        )}

        <div className="lg:col-span-9">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-cream-dark bg-white px-6 py-14 text-center">
              <p className="font-display text-xl font-extrabold text-charcoal">
                Tidak ada produk yang cocok
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/70">
                Coba kurangi kombinasi filter warna, ukuran, atau ubah kata kunci
                pencarian untuk melihat pilihan pakaian lainnya.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white transition hover:bg-coral-dark"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset Semua Filter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}