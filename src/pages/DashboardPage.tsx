import { DollarSign, TrendingUp, AlertCircle, Users, FileText, CheckCircle } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import PageHeader from '@/components/ui/PageHeader';
import Badge from '@/components/ui/Badge';
import { mockStats, mockInvoices, mockClients } from '@/lib/mockData';
import { InvoiceStatus } from '@/types';
import styles from './DashboardPage.module.css';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);
}

function statusVariant(status: InvoiceStatus): 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent' {
  const map: Record<InvoiceStatus, 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent'> = {
    paid: 'success',
    sent: 'info',
    overdue: 'danger',
    draft: 'neutral',
    cancelled: 'neutral',
  };
  return map[status];
}

export default function DashboardPage() {
  const recentInvoices = mockInvoices.slice(0, 5);
  const topClients = mockClients.slice(0, 4);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Here's what's happening with your business today."
      />
      <div className={styles.statsGrid}>
        <StatCard
          label="Total Revenue"
          value={formatCurrency(mockStats.total_revenue)}
          sub="All time"
          icon={<DollarSign size={20} />}
          color="success"
        />
        <StatCard
          label="Outstanding"
          value={formatCurrency(mockStats.outstanding)}
          sub="Awaiting payment"
          icon={<TrendingUp size={20} />}
          color="info"
        />
        <StatCard
          label="Overdue"
          value={formatCurrency(mockStats.overdue)}
          sub="Past due date"
          icon={<AlertCircle size={20} />}
          color="danger"
        />
        <StatCard
          label="Total Clients"
          value={String(mockStats.total_clients)}
          sub="Active clients"
          icon={<Users size={20} />}
          color="accent"
        />
        <StatCard
          label="Invoices Sent"
          value={String(mockStats.invoices_sent)}
          sub="Lifetime"
          icon={<FileText size={20} />}
          color="warning"
        />
        <StatCard
          label="Paid This Month"
          value={formatCurrency(mockStats.paid_this_month)}
          sub="Current month"
          icon={<CheckCircle size={20} />}
          color="success"
        />
      </div>

      <div className={styles.grid2}>
        <div className={styles.tableCard}>
          <div className={styles.cardHead}>
            <h3 className={styles.cardTitle}>Recent Invoices</h3>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Client</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Due</th>
              </tr>
            </thead>
            <tbody>
              {recentInvoices.map((inv) => (
                <tr key={inv.id}>
                  <td className={styles.mono}>{inv.invoice_number}</td>
                  <td>{inv.client_name}</td>
                  <td className={styles.amount}>{formatCurrency(inv.total)}</td>
                  <td><Badge label={inv.status} variant={statusVariant(inv.status)} /></td>
                  <td className={styles.muted}>{inv.due_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.tableCard}>
          <div className={styles.cardHead}>
            <h3 className={styles.cardTitle}>Top Clients</h3>
          </div>
          <div className={styles.clientList}>
            {topClients.map((client) => {
              const pct = client.total_invoiced > 0
                ? Math.round((client.total_paid / client.total_invoiced) * 100)
                : 0;
              return (
                <div key={client.id} className={styles.clientRow}>
                  <div className={styles.clientAvatar}>
                    {client.name.charAt(0)}
                  </div>
                  <div className={styles.clientInfo}>
                    <span className={styles.clientName}>{client.name}</span>
                    <span className={styles.clientCompany}>{client.company}</span>
                  </div>
                  <div className={styles.clientRight}>
                    <span className={styles.clientAmount}>{formatCurrency(client.total_invoiced)}</span>
                    <div className={styles.progressBar}>
                      <div className={styles.progressFill} style={{ width: `${pct}%` }} />
                    </div>
                    <span className={styles.clientPct}>{pct}% paid</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
