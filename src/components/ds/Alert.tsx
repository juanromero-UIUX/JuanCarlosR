import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import styles from './Alert.module.css';

export type AlertState = 'info' | 'negative' | 'alert';

const icons: Record<AlertState, IconName> = {
  info: 'alert-info',
  negative: 'alert-negative',
  alert: 'alert-warning',
};

type AlertProps = {
  state?: AlertState;
  /** "Filled=White": sin fondo (como en el encabezado de envío). Filled: fondo del estado. */
  filled?: boolean;
  title: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
};

/** DS Alert (set 2632:3057): Título Bold 16 + Texto Regular 16, ícono 24. */
export function Alert({ state = 'info', filled = false, title, children, action }: AlertProps) {
  return (
    <div
      className={[styles.root, styles[state], filled && styles.filled].filter(Boolean).join(' ')}
      role={state === 'info' ? 'status' : 'alert'}
    >
      <Icon name={icons[state]} size={24} />
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        {children && <div className={styles.text}>{children}</div>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
