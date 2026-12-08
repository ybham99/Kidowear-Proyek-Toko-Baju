import { Link } from 'react-router-dom';
import { ArrowRight, Ruler, Sparkles } from 'lucide-react';
import { PRODUCTS, AGE_GROUP_LABELS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { InteractiveClosetRack } from '../components/home/InteractiveClosetRack';
import type { AgeGroup } from '../types/product';

const AGE_CARDS: { group: AgeGroup; subtitle: string; badge: string }[] = [
  { group: '0-12-bulan', subtitle: 'Jumper & katun bambu lembut', badge: 'Bayi' },
  { group: '1-3-tahun', subtitle: 'Setelan & kaos aktif harian', badge: 'Balita' },
  { group: '4-6-tahun', subtitle: 'Kemeja, kulot & luaran nyaman', badge: 'Prasekolah' },
  { group: '7-12-tahun', subtitle: 'Raglan, kargo & jaket ringan', badge: 'Anak' },
];

export function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div className="space-y-10 sm:space-y-12">
      <InteractiveClosetRack />

      <section aria-labelledby="heading-age">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2
              id="heading-age"
              className="text-xl font-extrabold text-charcoal sm:text-2xl"
            >
              Belanja Berdasarkan Usia
            </h2>
            <p className="mt-1 text-sm text-charcoal/70">
              Pilih rentang usia si kecil untuk melihat ukuran yang pas.
            </p>
          </div>
          <Link
            to="/panduan-ukuran"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-mint hover:underline sm:text-sm"
          >
            <Ruler className="h-4 w-4" aria-hidden="true" />
            Panduan Ukuran
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {AGE_CARDS.map((card) => (
            <Link
              key={card.group}
              to={`/katalog?age=${card.group}`}
              className="group rounded-2xl border border-cream-dark bg-white p-4 transition hover:-translate-y-0.5 hover:border-coral hover:shadow-xs"
            >
              <span className="inline-block rounded-full bg-mint-light px-2.5 py-0.5 text-[11px] font-bold text-charcoal">
                {card.badge}
              </span>
              <h3 className="mt-2.5 font-display text-base font-extrabold text-charcoal group-hover:text-coral sm:text-lg">
                {AGE_GROUP_LABELS[card.group]}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-charcoal/70">
                {card.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="heading-featured">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-coral uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Koleksi Pilihan
            </span>
            <h2
              id="heading-featured"
              className="mt-0.5 text-xl font-extrabold text-charcoal sm:text-2xl"
            >
              Paling Disukai Orang Tua
            </h2>
          </div>
          <Link
            to="/katalog"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-coral hover:underline sm:text-sm"
          >
            Lihat Semua
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}