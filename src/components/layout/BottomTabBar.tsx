import { NavLink } from 'react-router-dom';
import { Home, Info, LayoutGrid, Ruler, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const BOTTOM_TABS = [
  { to: '/', label: 'Beranda', icon: Home, end: true },
  { to: '/katalog', label: 'Katalog', icon: LayoutGrid, end: false },
  { to: '/panduan-ukuran', label: 'Ukuran', icon: Ruler, end: false },
  { to: '/keranjang', label: 'Keranjang', icon: ShoppingBag, end: false },
  { to: '/tentang-proyek', label: 'Proyek', icon: Info, end: false },
];

export function BottomTabBar() {
  const { totalItems } = useCart();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 px-4 md:hidden">
      <nav
        aria-label="Navigasi bawah seluler"
        className="pointer-events-auto mx-auto max-w-md rounded-full border border-cream-dark/90 bg-white/90 p-1.5 shadow-[0_12px_32px_-6px_rgba(45,49,66,0.18)] backdrop-blur-md"
      >
        <div className="grid grid-cols-5 gap-1">
          {BOTTOM_TABS.map((tab) => {
            const Icon = tab.icon;
            const isCart = tab.to === '/keranjang';

            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `group relative flex flex-col items-center justify-center rounded-full py-2 text-[11px] font-bold transition-all duration-300 ease-out active:scale-90 ${
                    isActive
                      ? 'bg-[#FDECE9] text-coral shadow-2xs'
                      : 'text-charcoal/65 hover:bg-cream/80 hover:text-charcoal'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`relative transition-transform duration-300 ${
                        isActive ? 'animate-tab-pop -translate-y-0.5' : ''
                      }`}
                    >
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={isActive ? 2.4 : 2}
                        aria-hidden="true"
                      />
                      {isCart && totalItems > 0 && (
                        <span className="animate-tab-pop absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral px-1 text-[10px] font-extrabold text-white shadow-2xs">
                          {totalItems > 99 ? '99+' : totalItems}
                        </span>
                      )}
                    </span>

                    <span
                      className={`mt-0.5 transition-all duration-300 ${
                        isActive ? 'font-extrabold tracking-tight' : 'font-semibold'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}