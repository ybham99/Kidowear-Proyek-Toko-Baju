import { Info } from 'lucide-react';

export function DisclaimerBanner() {
  return (
    <div className="bg-charcoal text-cream px-4 py-2 text-xs sm:text-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 text-center">
        <Info className="h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
        <p>Proyek portofolio, tidak ada barang yang dijual.</p>
      </div>
    </div>
  );
}