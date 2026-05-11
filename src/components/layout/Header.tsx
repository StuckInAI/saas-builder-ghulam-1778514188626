import { useAuth } from '@/hooks/useAuth';
import { Bell, ChevronDown } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const { user } = useAuth();

  function getInitials(name: string): string {
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  }

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h2 className={styles.greeting}>
          Welcome back{user ? `, ${user.full_name.split(' ')[0]}` : ''} 👋
        </h2>
      </div>
      <div className={styles.right}>
        <button className={styles.iconBtn}>
          <Bell size={18} />
        </button>
        <div className={styles.userChip}>
          <div className={styles.avatar}>
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt="avatar" className={styles.avatarImg} />
            ) : (
              <span>{user ? getInitials(user.full_name) : 'U'}</span>
            )}
          </div>
          <span className={styles.userName}>{user?.full_name || 'User'}</span>
          <ChevronDown size={14} color="var(--color-text-muted)" />
        </div>
      </div>
    </header>
  );
}
