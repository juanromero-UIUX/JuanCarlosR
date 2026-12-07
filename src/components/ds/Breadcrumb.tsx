import { Fragment } from 'react';
import { Icon } from './Icon';
import styles from './Breadcrumb.module.css';

export type BreadcrumbItem = { label: string; href?: string; onClick?: () => void };

/** DS Breadcrumb: _Trail (Bold 14) + _Trail Arrow (arrow small/Right 16). El último es la página actual. */
export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Ruta de navegación">
      <ol className={styles.breadcrumb}>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={it.label}>
              <li>
                {last ? (
                  <span className={styles.current} aria-current="page">{it.label}</span>
                ) : (
                  <a
                    className={styles.trail}
                    href={it.href ?? '#'}
                    onClick={(e) => {
                      if (it.onClick) {
                        e.preventDefault();
                        it.onClick();
                      }
                    }}
                  >
                    {it.label}
                  </a>
                )}
              </li>
              {!last && (
                <li aria-hidden className={styles.arrow}>
                  <Icon name="arrow-small-right" size={16} />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
