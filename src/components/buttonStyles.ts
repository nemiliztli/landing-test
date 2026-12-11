export type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'highlight' | 'demo';

const BASE =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm text-body font-bold transition-colors duration-150 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-disabled disabled:text-muted';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-forest px-5 py-2 text-warm enabled:hover:bg-forest-dark',
  secondary:
    'border-2 border-fg px-5 py-2 text-fg enabled:hover:bg-fg/10 aria-pressed:bg-fg aria-pressed:text-surface',
  quiet: 'px-2 py-2 text-link underline decoration-2 underline-offset-4 enabled:hover:text-fg',
  highlight: 'bg-orange px-5 py-2 text-ink enabled:hover:bg-orange-light',
  demo: 'border-2 border-dashed border-fg px-4 py-2 font-normal italic text-fg enabled:hover:bg-fg/10',
};

export function buttonClasses(variant: ButtonVariant = 'primary', fullWidth = false) {
  return `${BASE} ${VARIANTS[variant]}${fullWidth ? ' w-full' : ''}`;
}
