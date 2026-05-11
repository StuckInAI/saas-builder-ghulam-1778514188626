import React from 'react';
import PageHeader from '@/components/ui/PageHeader';

export default function BillingPage() {
  return (
    <div>
      <PageHeader title="Billing" subtitle="Manage your subscription and billing details" />
      <div style={{ color: 'var(--color-text-secondary)', textAlign: 'center', padding: '60px 0' }}>
        Billing coming soon.
      </div>
    </div>
  );
}
