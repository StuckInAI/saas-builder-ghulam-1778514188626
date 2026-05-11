import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Download, Edit, Repeat } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { mockInvoices } from '@/lib/mockData';
import { InvoiceStatus } from '@/types';
import { toast } from 'sonner';
import styles from './InvoiceDetailPage.module.css';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(amount);
}

function statusVariant(status: InvoiceStatus): 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent' {
  const map: Record<InvoiceStatus, 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'accent'> = {
    paid: 'success', sent: 'info', overdue: 'danger', draft: 'neutral', cancelled: 'neutral',
  };
  return map[status];
}

export default function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const invoice = mockInvoices.find((inv) => inv.id === id);

  if (!invoice) {
    return (
      <div>
        <PageHeader title="Invoice Not Found" />
        <Button onClick={() => navigate('/invoices')}><ArrowLeft size={16} /> Back to Invoices</Button>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={invoice.invoice_number}
        subtitle={`Created on ${invoice.created_at}`}
        action={
          <div className={styles.actions}>
            <Button variant="secondary" size="sm" onClick={() => toast.info('Edit coming soon')}>
              <Edit size={14} /> Edit
            </Button>
            <Button variant="secondary" size="sm" onClick={() => toast.info('Download coming soon')}>
              <Download size={14} /> Download
            </Button>
            <Button size="sm" onClick={() => toast.success('Invoice sent!')}>
              <Send size={14} /> Send Invoice
            </Button>
          </div>
        }
      />

      <div className={styles.grid}>
        <div className={styles.invoiceCard}>
          <div className={styles.invoiceTop}>
            <div>
              <h2 className={styles.invoiceNum}>{invoice.invoice_number}</h2>
              <Badge label={invoice.status} variant={statusVariant(invoice.status)} />
              {invoice.is_recurring && (
                <span className={styles.recurring}><Repeat size={12} /> Recurring ({invoice.recurring_interval})</span>
              )}
            </div>
            <div className={styles.invoiceMeta}>
              <div className={styles.metaRow}><span className={styles.metaLabel}>Issue Date</span><span>{invoice.issue_date}</span></div>
              <div className={styles.metaRow}><span className={styles.metaLabel}>Due Date</span><span>{invoice.due_date}</span></div>
            </div>
          </div>

          <div className={styles.clientSection}>
            <span className={styles.sectionLabel}>Bill To</span>
            <strong className={styles.clientName}>{invoice.client_name}</strong>
          </div>

          <table className={styles.itemsTable}>
            <thead>
              <tr>
                <th>Description</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.description}</td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.rate)}</td>
                  <td className={styles.bold}>{formatCurrency(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.totals}>
            <div className={styles.totalRow}><span>Subtotal</span><span>{formatCurrency(invoice.subtotal)}</span></div>
            <div className={styles.totalRow}><span>Tax ({invoice.tax_rate}%)</span><span>{formatCurrency(invoice.tax_amount)}</span></div>
            <div className={`${styles.totalRow} ${styles.grandTotal}`}><span>Total</span><span>{formatCurrency(invoice.total)}</span></div>
          </div>

          {invoice.notes && (
            <div className={styles.notes}>
              <span className={styles.sectionLabel}>Notes</span>
              <p>{invoice.notes}</p>
            </div>
          )}
        </div>

        <div className={styles.sidebar}>
          <div className={styles.sideCard}>
            <h4 className={styles.sideTitle}>Payment Summary</h4>
            <div className={styles.payRow}><span>Invoice Total</span><strong>{formatCurrency(invoice.total)}</strong></div>
            <div className={styles.payRow}><span>Amount Paid</span><strong className={styles.green}>{invoice.status === 'paid' ? formatCurrency(invoice.total) : '$0.00'}</strong></div>
            <div className={styles.payRow}><span>Balance Due</span><strong className={invoice.status === 'paid' ? styles.green : styles.red}>{invoice.status === 'paid' ? '$0.00' : formatCurrency(invoice.total)}</strong></div>
          </div>
          <div className={styles.sideCard}>
            <h4 className={styles.sideTitle}>Actions</h4>
            <div className={styles.actionList}>
              <button className={styles.actionItem} onClick={() => toast.success('Payment link copied!')}>
                Copy Payment Link
              </button>
              <button className={styles.actionItem} onClick={() => toast.info('Reminder sent!')}>
                Send Reminder
              </button>
              <button className={styles.actionItem} onClick={() => toast.info('Marked as paid!')}>
                Mark as Paid
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '16px' }}>
        <Button variant="ghost" onClick={() => navigate('/invoices')}>
          <ArrowLeft size={15} /> Back to Invoices
        </Button>
      </div>
    </div>
  );
}
