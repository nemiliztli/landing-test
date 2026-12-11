import logoColor from '../assets/brand/nemili-logo-color.svg';
import logoReverse from '../assets/brand/nemili-logo-reverse.svg';
import logoBlack from '../assets/brand/nemili-logo-black.svg';
import symbolColor from '../assets/brand/nemili-symbol-color.svg';
import symbolReverse from '../assets/brand/nemili-symbol-reverse.svg';
import symbolBlack from '../assets/brand/nemili-symbol-black.svg';

export type LogoProps = {
  kind?: 'full' | 'symbol';
  variant?: 'color' | 'reverse' | 'black';
  width?: number;
  alt?: string;
};

const FILES = {
  full: { color: logoColor, reverse: logoReverse, black: logoBlack },
  symbol: { color: symbolColor, reverse: symbolReverse, black: symbolBlack },
};
// width / height from each file's viewBox
const RATIOS = {
  full: { color: 570 / 111, reverse: 502 / 98, black: 502 / 98 },
  symbol: { color: 339 / 185, reverse: 303 / 166, black: 303 / 166 },
};

export function Logo({ kind = 'full', variant = 'color', width, alt }: LogoProps) {
  const w = Math.max(width ?? (kind === 'full' ? 104 : 32), kind === 'full' ? 65 : 20);
  const h = Math.round(w / RATIOS[kind][variant]);
  const clear = kind === 'full' ? h : Math.round(h * 0.6);
  return (
    <span className="inline-flex shrink-0" style={{ padding: clear }}>
      <img src={FILES[kind][variant]} alt={alt ?? 'Nemili'} width={w} height={h} className="block max-w-none" />
    </span>
  );
}
