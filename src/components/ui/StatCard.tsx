import clsx from 'clsx';
import styles from './StatCard.module.css';

type StatCardProps = {
  label: string;
  value: string;
  sub?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color?: 'accent' | 'success' | 'warning' | 'danger' | 'info';
};

export default function StatCard({ label, value, sub, icon, color = 'accent' }: StatCardProps) {
  return (
    <div className={styles.card}>
      <div className={clsx(styles.iconWrap, styles[color])}>
        {icon}
      </div>
      <div className={styles.content}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{value}</span>
        {sub && <span className={styles.sub}>{sub}</span>}
      </div>
    </div>
  );
}
