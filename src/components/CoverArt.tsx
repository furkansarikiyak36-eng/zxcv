import { cn } from '@/lib/utils';

// Consistent, generative cover art — a branded visual language instead of
// repeated stock photos. Palette is deterministic per seed (e.g. category),
// hue/angle varies per title, so a category feels coherent while each session
// still looks distinct. No external images, works offline.

const PALETTES: [string, string][] = [
  ['#f59e0b', '#ef4444'], // warm — morning
  ['#6366f1', '#8b5cf6'], // indigo — focus
  ['#14b8a6', '#22c55e'], // teal — calm
  ['#3b82f6', '#6366f1'], // blue — sleep
  ['#ec4899', '#8b5cf6'], // rose
  ['#0ea5e9', '#14b8a6'], // sky
];

const GLYPHS = ['☀', '◎', '❋', '☾', '✦', '〜'];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export default function CoverArt({
  title,
  paletteSeed,
  className,
  showGlyph = true,
}: {
  title: string;
  paletteSeed?: string;
  className?: string;
  showGlyph?: boolean;
}) {
  const idx = hash(paletteSeed || title) % PALETTES.length;
  const [a, b] = PALETTES[idx];
  const angle = hash(title) % 360;

  return (
    <div
      aria-hidden
      className={cn('relative flex items-center justify-center overflow-hidden', className)}
      style={{ background: `linear-gradient(${angle}deg, ${a}, ${b})` }}
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute -bottom-10 -left-6 h-24 w-24 rounded-full bg-black/15 blur-2xl" />
      {showGlyph && <span className="select-none text-4xl text-white/85 drop-shadow">{GLYPHS[idx]}</span>}
    </div>
  );
}
