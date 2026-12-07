import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from './Icon';
import styles from './Button.module.css';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** DS: solo un icono a la vez. */
  leftIcon?: IconName;
  size?: 'large' | 'medium';
  /** primary = relleno #5A5AFF; secondary = contorno; link = solo texto. */
  variant?: 'primary' | 'secondary' | 'link';
  /** Ocupa todo el ancho del contenedor (botones del panel lateral). */
  block?: boolean;
};

export function Button({
  leftIcon,
  size = 'large',
  variant = 'secondary',
  block,
  children,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  const cls = [
    styles.button,
    styles[size],
    styles[variant],
    leftIcon && styles.withIcon,
    block && styles.block,
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button type={type} className={cls} {...rest}>
      {leftIcon && <Icon name={leftIcon} size={20} />}
      {children}
    </button>
  );
}
