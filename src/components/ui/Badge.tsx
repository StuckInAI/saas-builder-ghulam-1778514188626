import clsx from 'clsx';
import styles from './Badge.module.css';

type BadgeProps = {
  label: string;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent';
};

export default function Badge({ label, variant = 'neutral' }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[variant])}>
      {label}
    </span>
  );
}
