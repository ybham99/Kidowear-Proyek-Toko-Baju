import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-cream-dark bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <span className="font-display text-xl font-extrabold text-coral">
              Kido<span className="text-mint">wear</span>
            </span>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
              Pakaian harian lembut dan nyaman untuk anak usia 0–12 tahun.
              Dibangun sebagai studi kasus portofolio web e-commerce.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-wide text-charcoal uppercase">
              Jelajahi
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-charcoal/80">
              <li>
                <Link to="/katalog" className="hover:text-coral">
                  Semua Produk
                </Link>
              </li>
              <li>
                <Link to="/panduan-ukuran" className="hover:text-coral">
                  Panduan Ukuran Anak
                </Link>
              </li>
              <li>
                <Link to="/tentang-proyek" className="hover:text-coral">
                  Tentang Proyek & Studi Kasus
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-wide text-charcoal uppercase">
              Catatan Demo
            </h2>
            <p className="mt-3 rounded-xl bg-cream p-3 text-xs leading-relaxed text-charcoal/80">
              Proyek portofolio, tidak ada barang yang dijual. Seluruh harga,
              ongkos kirim, dan transaksi pada situs ini bersifat simulasi.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-cream-dark pt-6 text-center text-xs text-charcoal/60">
          &copy; {new Date().getFullYear()} Kidowear Demo Portfolio. Dibuat Oleh Moch Ilham Elsauma Putra Pratama
        </div>
      </div>
    </footer>
  );
}