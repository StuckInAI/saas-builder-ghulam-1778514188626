import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, ArrowLeft } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { toast } from 'sonner';
import { mockClients } from '@/lib/mockData';
import styles from './CreateInvoicePage.module.css';

type LineItem = {
  id: string;
  description: string;
  quantity: string;
  rate: string;
};

export default function CreateInvoicePage() {
  const navigate = useNavigate();
  const [clientId, setClientId] = useState('');
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  const [taxRate, setTaxRate] = useState('10');
  const [notes, setNotes] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringInterval, setRecurringInterval] = useState('monthly');
  const [items, setItems] = useState<LineItem[]>([
    { id: '1', description: '', quantity: '1', rate: '' },
  ]);

  function addItem() {
    setItems((prev) => [...prev, { id: String(Date.now()), description: '', quantity: '1', rate: '' }]);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function updateItem(id: string, field: keyof LineItem, value: string) {
    setItems((prev) => prev.map((item) => item.id === id ? { ...item, [field]: value } : item));
  }

  function calcSubtotal(): number {
    return items.reduce((sum, item) => {
      const qty = parseFloat(item.quantity) || 0;
      const rate = parseFloat(item.rate) || 0;
      return sum + qty * rate;
    }, 0);
  }

  const subtotal = calcSubtotal();
  const taxAmount = subtotal * (parseFloat(taxRate) / 100 || 0);
  const total = subtotal + taxAmount;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!clientId) { toast.error('Please select a client'); return; }
    if (items.some((i) => !i.description || !i.rate)) { toast.error('Please fill in all line items'); return; }
    toast.success('Invoice created successfully!');
    navigate('/invoices');
  }

  return (
    <div>
      <PageHeader
        title="Create Invoice"
        subtitle="Fill in the details to create a new invoice"
        action={
          <Button variant="ghost" onClick={() => navigate('/invoices')}>
            <ArrowLeft size={15} /> Back
          </Button>
        }
      />
      <form onSubmit={handleSubmit}>
        <div className={styles.grid}>
          <div className={styles.main}>
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Invoice Details</h3>
              <div className={styles.row2}>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Client</label>
                  <select
                    className={styles.select}
                    value={clientId}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setClientId(e.target.value)}
                    required
                  >
                    <option value="">Select a client...</option>
                    {mockClients.map((c) => (
                      <option key={c.id} value={c.id}>{c.name} — {c.company}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Tax Rate (%)</label>
                  <input
                    className={styles.input}
                    type="number"
                    value={taxRate}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTaxRate(e.target.value)}
                    min="0" max="100" step="0.5"
                  />
                </div>
              </div>
              <div className={styles.row2}>
                <Input label="Issue Date" type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
                <Input label="Due Date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
              </div>
            </div>

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Line Items</h3>
              <div className={styles.itemsHeader}>
                <span>Description</span>
                <span>Qty</span>
                <span>Rate</span>
                <span>Amount</span>
                <span></span>
              </div>
              {items.map((item) => (
                <div key={item.id} className={styles.itemRow}>
                  <input
                    className={styles.input}
                    placeholder="Service description..."
                    value={item.description}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateItem(item.id, 'description', e.target.value)}
                  />
                  <input
                    className={styles.input}
                    type="number" min="1"
                    value={item.quantity}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateItem(item.id, 'quantity', e.target.value)}
                  />
                  <input
                    className={styles.input}
                    type="number" min="0" step="0.01"
                    placeholder="0.00"
                    value={item.rate}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateItem(item.id, 'rate', e.target.value)}
                  />
                  <span className={styles.lineAmount}>
                    ${((parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0)).toFixed(2)}
                  </span>
                  <button type="button" className={styles.removeBtn} onClick={() => removeItem(item.id)}>
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
              <button type="button" className={styles.addItem} onClick={addItem}>
                <Plus size={15} /> Add Line Item
              </button>
            </div>

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Notes</h3>
              <textarea
                className={styles.textarea}
                placeholder="Optional notes for the client..."
                value={notes}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <div className={styles.aside}>
            <div className={styles.summaryCard}>
              <h3 className={styles.sectionTitle}>Summary</h3>
              <div className={styles.summaryRow}><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className={styles.summaryRow}><span>Tax ({taxRate || 0}%)</span><span>${taxAmount.toFixed(2)}</span></div>
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}><span>Total</span><strong>${total.toFixed(2)}</strong></div>
            </div>

            <div className={styles.recurringCard}>
              <h3 className={styles.sectionTitle}>Recurring Billing</h3>
              <label className={styles.toggleRow}>
                <input
                  type="checkbox"
                  checked={isRecurring}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIsRecurring(e.target.checked)}
                  className={styles.checkbox}
                />
                <span>Enable recurring billing</span>
              </label>
              {isRecurring && (
                <div className={styles.fieldGroup} style={{ marginTop: '12px' }}>
                  <label className={styles.label}>Interval</label>
                  <select
                    className={styles.select}
                    value={recurringInterval}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setRecurringInterval(e.target.value)}
                  >
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="annually">Annually</option>
                  </select>
                </div>
              )}
            </div>

            <Button type="submit" className={styles.submitBtn}>
              Create Invoice
            </Button>
            <Button variant="secondary" className={styles.submitBtn} onClick={() => toast.info('Saved as draft!')}>
              Save as Draft
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
