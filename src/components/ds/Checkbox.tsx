import { useEffect, useRef, type InputHTMLAttributes } from 'react';
import { Icon } from './Icon';
import styles from './Checkbox.module.css';

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  /** Etiqueta accesible (el diseño no muestra texto junto al check). */
  label: string;
  indeterminate?: boolean;
  error?: boolean;
};

/** DS "Check": Unchecked / Checked / Intermedio / Hover / Disabled / Error. */
export function Checkbox({ label, indeterminate = false, error, checked, className, ...rest }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const on = checked || indeterminate;
  return (
    <label className={[styles.check, className].filter(Boolean).join(' ')}>
      <input ref={ref} type="checkbox" className="sr-only" checked={checked} aria-label={label} {...rest} />
      <span className={[styles.box, on && styles.on, error && styles.error].filter(Boolean).join(' ')} aria-hidden>
        {indeterminate ? <Icon name="check-remove" size={16} /> : checked ? <Icon name="checkmark" size={16} /> : null}
      </span>
    </label>
  );
}
