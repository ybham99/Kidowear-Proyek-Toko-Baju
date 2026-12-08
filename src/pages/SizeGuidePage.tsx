import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { SIZE_GUIDE_DATA } from '../data/sizeGuide';

export function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-charcoal sm:text-3xl">
          Panduan Ukuran Pakaian Anak
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/75 sm:text-base">
          Gunakan tabel referensi berikut untuk menyesuaikan ukuran baju dengan
          tinggi badan, berat badan, dan lingkar dada anak usia 0–12 tahun.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-cream-dark bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-cream-dark bg-mint-light/70 text-xs font-extrabold tracking-wide text-charcoal uppercase">
                <th className="px-4 py-3.5">Ukuran</th>
                <th className="px-4 py-3.5">Perkiraan Usia</th>
                <th className="px-4 py-3.5">Tinggi Badan</th>
                <th className="px-4 py-3.5">Berat Badan</th>
                <th className="px-4 py-3.5">Lingkar Dada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-dark/70">
              {SIZE_GUIDE_DATA.map((row) => (
                <tr key={row.size} className="hover:bg-cream/60">
                  <td className="px-4 py-3 font-extrabold text-coral">
                    {row.size}
                  </td>
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {row.ageRange}
                  </td>
                  <td className="px-4 py-3 text-charcoal/80">{row.heightCm}</td>
                  <td className="px-4 py-3 text-charcoal/80">{row.weightKg}</td>
                  <td className="px-4 py-3 text-charcoal/80">{row.chestCm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl border border-cream-dark bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-charcoal">
          <Info className="h-5 w-5 text-mint" aria-hidden="true" />
          Tips Memilih Ukuran yang Tepat
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-charcoal/80">
          <li>
            <strong>Prioritaskan tinggi badan & lingkar dada:</strong> Pertumbuhan
            tiap anak berbeda meskipun berada di usia yang sama.
          </li>
          <li>
            <strong>Pilih satu ukuran lebih besar</strong> jika anak berada di
            batas atas rentang atau untuk model luaran seperti jaket dan
            kardigan.
          </li>
          <li>
            Toleransi jahitan pada produk katun alami berkisar antara 1–2 cm.
          </li>
        </ul>

        <div className="mt-5">
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white transition hover:bg-coral-dark"
          >
            Mulai Pilih Pakaian
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}