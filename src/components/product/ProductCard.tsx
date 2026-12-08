import { Link } from 'react-router-dom';
import type { Product } from '../../types/product';
import { AGE_GROUP_LABELS } from '../../data/products';
import { formatRupiah } from '../../utils/formatCurrency';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  // Ambil daftar warna unik untuk pratinjau titik warna
  const uniqueColors = Array.from(
    new Map(product.variants.map((v) => [v.colorName, v.colorHex])).entries()
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-cream-dark bg-white transition hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/produk/${product.slug}`}
        className="relative aspect-4/5 w-full overflow-hidden bg-cream"
      >
        <img
          src={product.images[0]}
          alt={`${product.name} - Pakaian anak ${AGE_GROUP_LABELS[product.ageGroup]}`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-charcoal shadow-2xs">
          {AGE_GROUP_LABELS[product.ageGroup]}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <Link
            to={`/produk/${product.slug}`}
            className="line-clamp-2 text-sm font-bold text-charcoal transition-colors group-hover:text-coral sm:text-base"
          >
            {product.name}
          </Link>
          <p className="mt-1.5 font-display text-base font-extrabold text-coral sm:text-lg">
            {formatRupiah(product.price)}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-cream-dark/70 pt-2.5">
          <div className="flex items-center gap-1.5" aria-label="Pilihan warna tersedia">
            {uniqueColors.map(([colorName, colorHex]) => (
              <span
                key={colorName}
                title={colorName}
                className="h-3.5 w-3.5 rounded-full border border-charcoal/20"
                style={{ backgroundColor: colorHex }}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-charcoal/60 capitalize">
            {product.category}
          </span>
        </div>
      </div>
    </article>
  );
}