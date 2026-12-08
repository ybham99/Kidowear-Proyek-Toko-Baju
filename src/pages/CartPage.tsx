import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatRupiah } from '../utils/formatCurrency';

export function CartPage() {
  const { items, totalItems, subtotal, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-cream-dark bg-white px-6 py-14 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream text-coral">
          <ShoppingBag className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-charcoal">
          Keranjang Belanja Kosong
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
          Belum ada pakaian yang ditambahkan. Jelajahi katalog untuk memilih
          ukuran dan warna yang sesuai untuk si kecil.
        </p>
        <Link
          to="/katalog"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-bold text-white transition hover:bg-coral-dark"
        >
          Mulai Belanja
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-dark pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-charcoal sm:text-3xl">
            Keranjang Belanja
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Total <strong className="text-charcoal">{totalItems}</strong> barang
            tersimpan di browser Anda.
          </p>
        </div>

        <Link
          to="/katalog"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-coral hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Tambah Produk Lain
        </Link>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {items.map((item) => (
            <article
              key={item.variantId}
              className="flex gap-4 rounded-2xl border border-cream-dark bg-white p-4"
            >
              <Link
                to={`/produk/${item.slug}`}
                className="aspect-4/5 w-20 shrink-0 overflow-hidden rounded-xl bg-cream sm:w-24"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/produk/${item.slug}`}
                      className="text-sm font-bold text-charcoal hover:text-coral sm:text-base"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs font-medium text-charcoal/70">
                      Warna: <span className="text-charcoal">{item.colorName}</span>{' '}
                      &bull; Ukuran:{' '}
                      <span className="text-charcoal">{item.size}</span>
                    </p>
                    <p className="mt-1.5 font-display text-sm font-extrabold text-coral sm:text-base">
                      {formatRupiah(item.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.variantId)}
                    aria-label={`Hapus ${item.name} dari keranjang`}
                    className="rounded-lg p-2 text-charcoal/50 transition hover:bg-[#FDECE9] hover:text-coral-dark"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-cream-dark/60 pt-3">
                  <div className="flex items-center rounded-full border border-cream-dark bg-cream p-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.variantId, item.quantity - 1)
                      }
                      aria-label={`Kurangi jumlah ${item.name}`}
                      className="rounded-full p-1.5 text-charcoal hover:bg-white"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold sm:text-sm">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.variantId, item.quantity + 1)
                      }
                      aria-label={`Tambah jumlah ${item.name}`}
                      className="rounded-full p-1.5 text-charcoal hover:bg-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="text-xs font-bold text-charcoal sm:text-sm">
                    Subtotal: {formatRupiah(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-22 rounded-2xl border border-cream-dark bg-white p-5 sm:p-6">
            <h2 className="text-base font-extrabold text-charcoal">
              Ringkasan Belanja
            </h2>

            <dl className="mt-4 space-y-2.5 border-b border-cream-dark pb-4 text-sm">
              <div className="flex justify-between text-charcoal/80">
                <dt>Total Barang ({totalItems})</dt>
                <dd className="font-semibold text-charcoal">
                  {formatRupiah(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-charcoal/80">
                <dt>Ongkos Kirim Contoh</dt>
                <dd className="text-xs font-medium text-charcoal/60">
                  Dihitung saat checkout
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-bold text-charcoal">
                Total Sementara
              </span>
              <span className="font-display text-xl font-extrabold text-coral">
                {formatRupiah(subtotal)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-coral-dark"
            >
              Lanjut ke Checkout
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}