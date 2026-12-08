import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Package,
  Receipt,
} from 'lucide-react';
import type { OrderConfirmation, PaymentMethod } from '../types/cart';
import { formatRupiah } from '../utils/formatCurrency';

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  'qris-simulasi': 'QRIS Simulasi',
  'transfer-bank': 'Transfer Virtual Account (Simulasi)',
  'ewallet-simulasi': 'Dompet Digital (Simulasi)',
};

export function OrderConfirmationPage() {
  const location = useLocation();
  const stateOrder = (location.state as { order?: OrderConfirmation } | null)
    ?.order;

  let order: OrderConfirmation | undefined = stateOrder;

  if (!order) {
    try {
      const saved = sessionStorage.getItem('kidowear_last_order');
      if (saved) {
        order = JSON.parse(saved) as OrderConfirmation;
      }
    } catch {
      order = undefined;
    }
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-cream-dark bg-white p-8 text-center">
        <h1 className="text-xl font-extrabold text-charcoal">
          Belum Ada Riwayat Pesanan Simulasi
        </h1>
        <p className="mt-2 text-sm text-charcoal/70">
          Silakan pilih produk dan selesaikan alur checkout terlebih dahulu.
        </p>
        <Link
          to="/katalog"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white"
        >
          Jelajahi Katalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-3xl border border-cream-dark bg-white p-6 text-center sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint-light text-mint">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </div>

        <span className="mt-4 inline-block rounded-full bg-cream px-3.5 py-1 text-xs font-bold text-charcoal/80">
          Pesanan Simulasi Berhasil Dibuat
        </span>

        <h1 className="mt-3 text-2xl font-extrabold text-charcoal sm:text-3xl">
          Terima Kasih, {order.customerName}!
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/75">
          Ini adalah halaman konfirmasi simulasi untuk proyek portofolio. Tidak
          ada tagihan atau pengiriman fisik yang diproses.
        </p>

        <div className="mt-5 inline-flex flex-col items-center rounded-2xl border border-cream-dark bg-cream px-6 py-3">
          <span className="text-[11px] font-bold tracking-wider text-charcoal/60 uppercase">
            Nomor Pesanan Contoh
          </span>
          <span className="mt-0.5 font-display text-lg font-extrabold text-coral sm:text-xl">
            {order.orderNumber}
          </span>
          <span className="mt-0.5 text-xs text-charcoal/65">
            {order.createdAt}
          </span>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-cream-dark bg-white p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-charcoal">
            <MapPin className="h-4 w-4 text-coral" aria-hidden="true" />
            Informasi Pengiriman Contoh
          </h2>
          <div className="mt-3 space-y-1 text-sm text-charcoal/80">
            <p className="font-bold text-charcoal">{order.customerName}</p>
            <p>{order.phone}</p>
            <p className="leading-relaxed">{order.address}</p>
            <p className="pt-2 text-xs font-semibold text-mint">
              {order.shipping.name} ({order.shipping.estimate})
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-cream-dark bg-white p-5">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-charcoal">
            <Receipt className="h-4 w-4 text-mint" aria-hidden="true" />
            Metode Pembayaran Simulasi
          </h2>
          <div className="mt-3 space-y-2 text-sm text-charcoal/80">
            <p className="font-bold text-charcoal">
              {PAYMENT_LABELS[order.paymentMethod]}
            </p>
            <span className="inline-block rounded-full bg-mint-light px-3 py-1 text-xs font-bold text-charcoal">
              Status: Lunas (Simulasi)
            </span>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-cream-dark bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-charcoal">
          <Package className="h-4 w-4 text-coral" aria-hidden="true" />
          Rincian Barang
        </h2>

        <ul className="mt-4 divide-y divide-cream-dark/70 border-b border-cream-dark pb-4">
          {order.items.map((item) => (
            <li
              key={item.variantId}
              className="flex items-center justify-between gap-3 py-3 text-sm"
            >
              <div>
                <p className="font-bold text-charcoal">{item.name}</p>
                <p className="text-xs text-charcoal/70">
                  Warna: {item.colorName} &bull; Ukuran: {item.size} &bull;{' '}
                  {item.quantity}x {formatRupiah(item.price)}
                </p>
              </div>
              <span className="font-bold text-charcoal">
                {formatRupiah(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between text-charcoal/80">
            <dt>Subtotal Produk</dt>
            <dd className="font-semibold text-charcoal">
              {formatRupiah(order.subtotal)}
            </dd>
          </div>
          <div className="flex justify-between text-charcoal/80">
            <dt>Ongkos Kirim Contoh</dt>
            <dd className="font-semibold text-charcoal">
              {formatRupiah(order.shipping.cost)}
            </dd>
          </div>
          <div className="flex items-center justify-between border-t border-cream-dark pt-3">
            <dt className="text-base font-extrabold text-charcoal">
              Total Simulasi
            </dt>
            <dd className="font-display text-xl font-extrabold text-coral">
              {formatRupiah(order.total)}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-bold text-white transition hover:bg-coral-dark"
          >
            Kembali ke Katalog
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/tentang-proyek"
            className="inline-flex items-center gap-2 rounded-full border border-cream-dark bg-cream px-5 py-3 text-sm font-bold text-charcoal transition hover:border-mint"
          >
            Lihat Studi Kasus Proyek
          </Link>
        </div>
      </section>
    </div>
  );
}