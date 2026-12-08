import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  ExternalLink,
  Layers,
  ShieldCheck,
  Target,
} from 'lucide-react';

const TECH_STACK = [
  {
    name: 'React + TypeScript',
    detail: 'Komponen modular dengan kontrak tipe data ketat untuk varian produk dan keranjang.',
  },
  {
    name: 'Vite',
    detail: 'Bundler cepat dengan optimasi aset produksi untuk performa Lighthouse tinggi.',
  },
  {
    name: 'Tailwind CSS',
    detail: 'Styling mobile-first (360px, 768px, 1280px) dengan palet warna krem, koral, dan mint.',
  },
  {
    name: 'React Router (URL Search Params)',
    detail: 'Sinkronisasi filter gabungan dan pencarian ke URL agar tetap bertahan saat halaman dimuat ulang.',
  },
  {
    name: 'Browser localStorage',
    detail: 'Penyimpanan persisten item keranjang belanja di sisi klien tanpa biaya server.',
  },
];

export function AboutProjectPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="rounded-3xl border border-cream-dark bg-white p-6 sm:p-10">
        <span className="inline-block rounded-full bg-mint-light px-3.5 py-1 text-xs font-bold text-charcoal">
          Studi Kasus Portofolio Front-End
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-charcoal sm:text-4xl">
          Tentang Proyek Kidowear
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
          Kidowear adalah prototipe aplikasi web toko pakaian anak usia 0–12
          tahun yang dirancang untuk mensimulasikan pengalaman belanja daring
          secara menyeluruh—mulai dari eksplorasi katalog berdasarkan usia
          hingga konfirmasi pesanan—dengan biaya infrastruktur Rp0.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://github.com/ybham99/Kidowear-Proyek-Toko-Baju.git"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-bold text-white transition hover:bg-charcoal/90"
          >
            Repository GitHub
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white transition hover:bg-coral-dark"
          >
            Coba Demo Belanja
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-cream-dark bg-white p-6">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-charcoal">
            <Target className="h-5 w-5 text-coral" aria-hidden="true" />
            Masalah & Tujuan Pengguna
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
            Orang tua sering kesulitan mencocokkan ukuran pakaian anak yang
            tumbuh cepat. Kidowear menempatkan filter rentang usia, tabel panduan
            tinggi/berat/lingkar dada, serta validasi kombinasi warna dan ukuran
            sebagai inti pengalaman pengguna.
          </p>
        </section>

        <section className="rounded-2xl border border-cream-dark bg-white p-6">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-charcoal">
            <Layers className="h-5 w-5 text-mint" aria-hidden="true" />
            Keputusan Arsitektur
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
            Alih-alih bergantung pada database gratis yang berisiko dijeda saat
            tidak aktif, seluruh katalog dimodelkan dalam dataset TypeScript
            terstruktur sementara state keranjang dikelola melalui React Context
            dan <code>localStorage</code> agar demo selalu siap diakses kapan
            saja.
          </p>
        </section>
      </div>

      <section className="rounded-2xl border border-cream-dark bg-white p-6">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-charcoal">
          <Code2 className="h-5 w-5 text-coral" aria-hidden="true" />
          Teknologi yang Digunakan
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className="rounded-xl border border-cream-dark bg-cream/60 p-4"
            >
              <h3 className="text-sm font-extrabold text-charcoal">
                {tech.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                {tech.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-cream-dark bg-mint-light/50 p-6">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-charcoal">
          <ShieldCheck className="h-5 w-5 text-mint" aria-hidden="true" />
          Privasi & Batasan Simulasi
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
          Proyek portofolio, tidak ada barang yang dijual. Seluruh gambar,
          harga, tarif ongkos kirim, dan metode pembayaran pada situs ini hanya
          digunakan untuk demonstrasi antarmuka dan tidak terhubung dengan
          sistem transaksi nyata.
        </p>
      </section>
    </div>
  );
}