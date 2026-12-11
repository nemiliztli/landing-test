import type { ComponentProps } from 'react';
import { buttonClasses, type ButtonVariant } from './buttonStyles';

export type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
  fullWidth?: boolean;
};

export function Button({ variant = 'primary', fullWidth = false, type, className, children, ...rest }: ButtonProps) {
  return (
    <button type={type ?? 'button'} className={`${buttonClasses(variant, fullWidth)} ${className ?? ''}`} {...rest}>
      {variant === 'demo' && <span className="text-caption font-bold not-italic uppercase tracking-wide">Demo</span>}
      {children}
    </button>
  );
}
