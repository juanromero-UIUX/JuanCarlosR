import { useId } from 'react';
import { Icon } from './Icon';
import styles from './FormFields.module.css';

type Option = { value: string; label: string };

/** DS "Selection input V2": título Medium 14 + input-box h40 r100 con Dropdown arrow 24. */
export function SelectField({
  label,
  value,
  options,
  placeholder = 'Selecciona',
  onChange,
}: {
  label: string;
  value: string;
  options: Option[];
  placeholder?: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.title}>{label}</label>
      <div className={styles.selectBox}>
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={value ? '' : styles.placeholder}>
          <option value="" disabled>{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <Icon name="dropdown-arrow" size={24} className={styles.arrow} />
      </div>
    </div>
  );
}

/** DS "RadioButton-Lista" con "Hover icon" de ayuda opcional. */
export function RadioGroup({
  label,
  name,
  value,
  options,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  options: (Option & { help?: string })[];
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className={styles.radioGroup}>
      <legend className={styles.title}>{label}</legend>
      {options.map((o) => (
        <div key={o.value} className={styles.radioRow}>
          <label className={styles.radio}>
            <input
              type="radio"
              className="sr-only"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            <span className={styles.radioBox} aria-hidden>
              <Icon name={value === o.value ? 'radio-on' : 'radio-off'} size={20} />
            </span>
            <span className={styles.radioLabel}>{o.label}</span>
          </label>
          {o.help && (
            <span title={o.help} className={styles.help}>
              <Icon name="help-24" size={24} label={o.help} />
            </span>
          )}
        </div>
      ))}
    </fieldset>
  );
}

/** DS "Text input V2" / Text Area: h104 r16 p12. */
export function TextAreaField({
  label,
  optional,
  value,
  onChange,
}: {
  label: string;
  optional?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.title}>
        {label} {optional && <span className={styles.optional}>(opcional)</span>}
      </label>
      <textarea id={id} className={styles.textarea} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
