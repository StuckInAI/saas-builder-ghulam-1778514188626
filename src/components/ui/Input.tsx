import styles from './Input.module.css';

type InputProps = {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
};

export default function Input({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  required,
  disabled,
  name,
}: InputProps) {
  return (
    <div className={styles.wrap}>
      {label && <label className={styles.label}>{label}</label>}
      <input
        className={styles.input}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        name={name}
      />
    </div>
  );
}
