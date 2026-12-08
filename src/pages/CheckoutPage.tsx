import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ShieldAlert,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import type {
  OrderConfirmation,
  PaymentMethod,
  ShippingOption,
} from '../types/cart';
import { formatRupiah } from '../utils/formatCurrency';

const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'hemat',
    name: 'Kurir Hemat (Simulasi)',
    estimate: 'Estimasi 3–5 hari kerja',
    cost: 8000,
  },
  {
    id: 'reguler',
    name: 'Kurir Reguler (Simulasi)',
    estimate: 'Estimasi 2–3 hari kerja',
    cost: 12000,
  },
  {
    id: 'kilat',
    name: 'Kurir Kilat (Simulasi)',
    estimate: 'Estimasi 1 hari kerja',
    cost: 22000,
  },
];

const PAYMENT_METHODS: {
  id: PaymentMethod;
  label: string;
  description: string;
}[] = [
  {
    id: 'qris-simulasi',
    label: 'QRIS Simulasi',
    description: 'Konfirmasi instan tanpa memindai kode sungguhan',
  },
  {
    id: 'transfer-bank',
    label: 'Transfer Virtual Account (Simulasi)',
    description: 'Simulasi pembayaran antarbank otomatis',
  },
  {
    id: 'ewallet-simulasi',
    label: 'Dompet Digital (Simulasi)',
    description: 'Simulasi saldo e-wallet tanpa menghubungkan akun',
  },
];

interface FormErrors {
  customerName?: string;
  phone?: string;
  address?: string;
}

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [selectedShippingId, setSelectedShippingId] = useState('reguler');
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('qris-simulasi');
  const [errors, setErrors] = useState<FormErrors>({});

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-cream-dark bg-white p-8 text-center">
        <h1 className="text-xl font-extrabold text-charcoal">
          Tidak Ada Barang untuk di-Checkout
        </h1>
        <p className="mt-2 text-sm text-charcoal/70">
          Silakan pilih produk terlebih dahulu sebelum mengisi formulir
          checkout simulasi.
        </p>
        <Link
          to="/katalog"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white"
        >
          Ke Katalog Produk
        </Link>
      </div>
    );
  }

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === selectedShippingId) ??
    SHIPPING_OPTIONS[1];
  const grandTotal = subtotal + selectedShipping.cost;

  const fillSampleData = () => {
    setCustomerName('Budi Santoso (Contoh)');
    setPhone('081200001234');
    setAddress('Jl. Melati No. 12, Kel. Sukamaju, Kota Bandung 40123');
    setErrors({});
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!customerName.trim()) {
      nextErrors.customerName = 'Nama penerima wajib diisi.';
    } else if (customerName.trim().length < 3) {
      nextErrors.customerName = 'Nama penerima minimal 3 karakter.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      nextErrors.phone = 'Nomor telepon contoh wajib diisi.';
    } else if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      nextErrors.phone = 'Masukkan 9–15 digit angka nomor telepon contoh.';
    }

    if (!address.trim()) {
      nextErrors.address = 'Alamat pengiriman contoh wajib diisi.';
    } else if (address.trim().length < 10) {
      nextErrors.address =
        'Tuliskan alamat contoh yang lebih lengkap (minimal 10 karakter).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const randomCode = Math.floor(100 + Math.random() * 900);
    const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');

    const order: OrderConfirmation = {
      orderNumber: `KDW-${dateStamp}-${randomCode}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      shipping: selectedShipping,
      paymentMethod,
      items: [...items],
      subtotal,
      total: grandTotal,
      createdAt: new Date().toLocaleString('id-ID', {
        dateStyle: 'long',
        timeStyle: 'short',
      }),
    };

    try {
      sessionStorage.setItem('kidowear_last_order', JSON.stringify(order));
    } catch {
    }

    clearCart();
    navigate('/konfirmasi', { state: { order } });
  };

  return (
    <div>
      <Link
        to="/keranjang"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-charcoal/75 hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Kembali ke Keranjang
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-charcoal sm:text-3xl">
            Checkout Simulasi
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Lengkapi data pengiriman contoh untuk menyelesaikan simulasi
            pesanan.
          </p>
        </div>

        <button
          type="button"
          onClick={fillSampleData}
          className="inline-flex items-center gap-1.5 rounded-full border border-mint bg-mint-light px-4 py-2 text-xs font-bold text-charcoal transition hover:bg-mint hover:text-white"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Isi Data Contoh Otomatis
        </button>
      </div>

      <div
        role="note"
        className="mt-5 flex items-start gap-3 rounded-2xl border border-coral/30 bg-[#FDECE9] p-4 text-xs sm:text-sm"
      >
        <ShieldAlert
          className="mt-0.5 h-5 w-5 shrink-0 text-coral-dark"
          aria-hidden="true"
        />
        <p className="leading-relaxed text-charcoal">
          <strong>Gunakan data contoh:</strong> Jangan masukkan alamat rumah
          asli, nomor kartu, atau kata sandi. Data formulir ini tidak dikirim
          atau disimpan ke server mana pun.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 grid gap-8 lg:grid-cols-12"
      >
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-2xl border border-cream-dark bg-white p-5 sm:p-6">
            <h2 className="text-base font-extrabold text-charcoal">
              1. Data Penerima (Contoh)
            </h2>

            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-xs font-bold text-charcoal uppercase"
                >
                  Nama Lengkap Penerima
                </label>
                <input
                  id="customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (errors.customerName) {
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }
                  }}
                  placeholder="Contoh: Rina Wijaya"
                  aria-invalid={Boolean(errors.customerName)}
                  aria-describedby={
                    errors.customerName ? 'error-name' : undefined
                  }
                  className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                    errors.customerName
                      ? 'border-coral-dark bg-[#FDECE9]/40'
                      : 'border-cream-dark bg-cream focus:border-mint focus:bg-white'
                  }`}
                />
                {errors.customerName && (
                  <p
                    id="error-name"
                    className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-coral-dark"
                  >
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="customer-phone"
                  className="block text-xs font-bold text-charcoal uppercase"
                >
                  Nomor Telepon Contoh
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  placeholder="Contoh: 081200001234"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                    errors.phone
                      ? 'border-coral-dark bg-[#FDECE9]/40'
                      : 'border-cream-dark bg-cream focus:border-mint focus:bg-white'
                  }`}
                />
                {errors.phone && (
                  <p
                    id="error-phone"
                    className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-coral-dark"
                  >
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="customer-address"
                  className="block text-xs font-bold text-charcoal uppercase"
                >
                  Alamat Pengiriman Contoh
                </label>
                <textarea
                  id="customer-address"
                  rows={3}
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (errors.address) {
                      setErrors((prev) => ({ ...prev, address: undefined }));
                    }
                  }}
                  placeholder="Contoh: Jl. Kenanga No. 5, Kecamatan Coblong, Bandung"
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={
                    errors.address ? 'error-address' : undefined
                  }
                  className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                    errors.address
                      ? 'border-coral-dark bg-[#FDECE9]/40'
                      : 'border-cream-dark bg-cream focus:border-mint focus:bg-white'
                  }`}
                />
                {errors.address && (
                  <p
                    id="error-address"
                    className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-coral-dark"
                  >
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.address}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-cream-dark bg-white p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-charcoal">
              <Truck className="h-4 w-4 text-mint" aria-hidden="true" />
              2. Pilihan Pengiriman Contoh
            </h2>

            <div className="mt-4 space-y-2.5">
              {SHIPPING_OPTIONS.map((option) => {
                const selected = option.id === selectedShippingId;
                return (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border-2 p-3.5 transition ${
                      selected
                        ? 'border-mint bg-mint-light/50'
                        : 'border-cream-dark bg-white hover:border-charcoal/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value={option.id}
                        checked={selected}
                        onChange={() => setSelectedShippingId(option.id)}
                        className="h-4 w-4 accent-mint"
                      />
                      <div>
                        <p className="text-sm font-bold text-charcoal">
                          {option.name}
                        </p>
                        <p className="text-xs text-charcoal/70">
                          {option.estimate}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-extrabold text-charcoal">
                      {formatRupiah(option.cost)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-cream-dark bg-white p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-charcoal">
              <CreditCard className="h-4 w-4 text-coral" aria-hidden="true" />
              3. Metode Pembayaran Simulasi
            </h2>

            <div className="mt-4 space-y-2.5">
              {PAYMENT_METHODS.map((method) => {
                const selected = method.id === paymentMethod;
                return (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3.5 transition ${
                      selected
                        ? 'border-coral bg-[#FDECE9]/40'
                        : 'border-cream-dark bg-white hover:border-charcoal/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={selected}
                      onChange={() => setPaymentMethod(method.id)}
                      className="mt-0.5 h-4 w-4 accent-coral"
                    />
                    <div>
                      <p className="text-sm font-bold text-charcoal">
                        {method.label}
                      </p>
                      <p className="text-xs text-charcoal/70">
                        {method.description}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-22 rounded-2xl border border-cream-dark bg-white p-5 sm:p-6">
            <h2 className="text-base font-extrabold text-charcoal">
              Ringkasan Pesanan
            </h2>

            <ul className="mt-4 divide-y divide-cream-dark/70 border-b border-cream-dark pb-4">
              {items.map((item) => (
                <li
                  key={item.variantId}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <div>
                    <p className="font-bold text-charcoal">{item.name}</p>
                    <p className="text-xs text-charcoal/70">
                      {item.colorName} &bull; {item.size} &bull; x{item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold text-charcoal">
                    {formatRupiah(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-charcoal/80">
                <dt>Subtotal Produk</dt>
                <dd className="font-semibold text-charcoal">
                  {formatRupiah(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-charcoal/80">
                <dt>{selectedShipping.name}</dt>
                <dd className="font-semibold text-charcoal">
                  {formatRupiah(selectedShipping.cost)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-cream-dark pt-3">
                <dt className="text-base font-extrabold text-charcoal">
                  Total Pembayaran
                </dt>
                <dd className="font-display text-xl font-extrabold text-coral">
                  {formatRupiah(grandTotal)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-coral-dark"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Bayar Sekarang (Simulasi)
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}