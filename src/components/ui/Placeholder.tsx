import { ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Clearly labelled stand-in for a photo NoqTech still needs to supply.
 * Replace by swapping the `visual` in lib/constants.ts for { src, alt }.
 */
export function Placeholder({ label, className, tone = 'light' }: { label: string; className?: string; tone?: 'light' | 'dark' }) {
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label.replace(/[[\]]/g, '')}`}
      className={cn(
        'flex h-full w-full flex-col items-center justify-center gap-3 border-2 border-dashed p-6 text-center',
        tone === 'light' ? 'border-line-strong bg-paper text-muted' : 'border-white/25 bg-white/5 text-white/60',
        className,
      )}
    >
      <ImageIcon className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
      <span className="max-w-[28ch] text-sm font-medium leading-snug">{label}</span>
    </div>
  );
}
