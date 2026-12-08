import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const NAV_LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/katalog', label: 'Katalog' },
  { to: '/panduan-ukuran', label: 'Panduan Ukuran' },
  { to: '/tentang-proyek', label: 'Tentang Proyek' },
];

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/katalog?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/katalog');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cream-dark bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link
          to="/"
          className="shrink-0 font-display text-xl font-extrabold tracking-tight text-coral sm:text-2xl"
        >
          Kido<span className="text-mint">wear</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-coral'
                    : 'text-charcoal/80 hover:text-charcoal'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-3 md:flex-initial">
          <form onSubmit={handleSearch} className="relative w-full max-w-64">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari baju anak..."
              aria-label="Cari produk"
              className="w-full rounded-full border border-cream-dark bg-white py-1.5 pr-9 pl-4 text-sm focus:border-mint focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Jalankan pencarian"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-charcoal/60 hover:text-coral"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <Link
            to="/keranjang"
            className="relative hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-charcoal shadow-2xs ring-1 ring-cream-dark transition hover:ring-coral md:flex"
            aria-label={`Keranjang belanja, ${totalItems} barang`}
          >
            <ShoppingBag className="h-5 w-5 text-coral" />
            <span>Keranjang</span>
            {totalItems > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-coral px-1 text-xs font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}