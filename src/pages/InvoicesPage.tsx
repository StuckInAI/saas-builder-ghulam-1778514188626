import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { mockInvoices } from '@/lib/mockData';
import { Invoice, InvoiceStatus } from '@/types';
import styles from './InvoicesPage.module.css';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);
}

function statusVariant(status: InvoiceStatus): 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent' {
  const map: Record<InvoiceStatus, 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent'> = {
    paid: 'success', sent: 'info', overdue: 'danger', draft: 'neutral', cancelled: 'neutral',
  };
  return map[status];
}

export default function InvoicesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<InvoiceStatus | 'all'>('all');

  const filtered = mockInvoices.filter((inv: Invoice) => {
    const matchSearch = inv.invoice_number.toLowerCase().includes(search.toLowerCase()) ||
      inv.client_name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || inv.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statuses: Array<InvoiceStatus | 'all'> = ['all', 'draft', 'sent', 'paid', 'overdue', 'cancelled'];

  return (
    <div>
      <PageHeader
        title="Invoices"
        subtitle="Manage and track all your invoices"
        action={
          <Button onClick={() => navigate('/invoices/new')}>
            <Plus size={16} />
            New Invoice
          </Button>
        }
      />

      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input
            className={styles.search}
            placeholder="Search invoices..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.filters}>
          <Filter size={14} color="var(--color-text-muted)" />
          {statuses.map((s) => (
            <button
              key={s}
              className={`${styles.filterBtn} ${filterStatus === s ? styles.filterActive : ''}`}
              onClick={() => setFilterStatus(s)}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Client</th>
              <th>Issue Date</th>
              <th>Due Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Type</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv) => (
              <tr key={inv.id} className={styles.clickRow} onClick={() => navigate(`/invoices/${inv.id}`)}>                
                <td className={styles.mono}>{inv.invoice_number}</td>
                <td className={styles.bold}>{inv.client_name}</td>
                <td className={styles.muted}>{inv.issue_date}</td>
                <td className={styles.muted}>{inv.due_date}</td>
                <td className={styles.amount}>{formatCurrency(inv.total)}</td>
                <td><Badge label={inv.status} variant={statusVariant(inv.status)} /></td>
                <td><Badge label={inv.is_recurring ? 'Recurring' : 'One-time'} variant={inv.is_recurring ? 'accent' : 'neutral'} /></td>
                <td className={styles.actionCell}>
                  <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); navigate(`/invoices/${inv.id}`); }}>
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className={styles.empty}>
            <FileText />
            <p>No invoices found</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FileText() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <polyline points="14,2 14,8 20,8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10,9 9,9 8,9"/>
    </svg>
  );
}
