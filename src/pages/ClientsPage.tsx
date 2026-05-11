import { useState } from 'react';
import { Search, Plus, Mail, Phone, Building2 } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { mockClients } from '@/lib/mockData';
import { toast } from 'sonner';
import styles from './ClientsPage.module.css';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);
}

export default function ClientsPage() {
  const [search, setSearch] = useState('');

  const filtered = mockClients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Clients"
        subtitle="Manage your client relationships"
        action={
          <Button onClick={() => toast.info('Add client form coming soon!')}>
            <Plus size={16} /> Add Client
          </Button>
        }
      />
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input
            className={styles.search}
            placeholder="Search clients..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          />
        </div>
        <span className={styles.count}>{filtered.length} client{filtered.length !== 1 ? 's' : ''}</span>
      </div>
      <div className={styles.grid}>
        {filtered.map((client) => {
          const payPct = client.total_invoiced > 0
            ? Math.round((client.total_paid / client.total_invoiced) * 100)
            : 0;
          return (
            <div key={client.id} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.avatar}>{client.name.charAt(0)}</div>
                <div className={styles.info}>
                  <h3 className={styles.name}>{client.name}</h3>
                  <span className={styles.company}><Building2 size={12} /> {client.company}</span>
                </div>
              </div>
              <div className={styles.contactList}>
                <span className={styles.contact}><Mail size={12} /> {client.email}</span>
                <span className={styles.contact}><Phone size={12} /> {client.phone}</span>
              </div>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Invoiced</span>
                  <span className={styles.statValue}>{formatCurrency(client.total_invoiced)}</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Paid</span>
                  <span className={styles.statValue} style={{ color: 'var(--color-success)' }}>{formatCurrency(client.total_paid)}</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Outstanding</span>
                  <span className={styles.statValue} style={{ color: client.total_invoiced - client.total_paid > 0 ? 'var(--color-warning)' : 'var(--color-success)' }}>{formatCurrency(client.total_invoiced - client.total_paid)}</span>
                </div>
              </div>
              <div className={styles.progressSection}>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${payPct}%` }} />
                </div>
                <span className={styles.progressLabel}>{payPct}% paid</span>
              </div>
              <div className={styles.cardActions}>
                <Button variant="secondary" size="sm" onClick={() => toast.info('View invoices')}>
                  View Invoices
                </Button>
                <Button variant="ghost" size="sm" onClick={() => toast.info('Send email coming soon!')}>
                  <Mail size={13} />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
