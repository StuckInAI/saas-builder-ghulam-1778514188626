export type UserRole = 'admin' | 'member';

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

export type PlanTier = 'starter' | 'growth' | 'enterprise';

export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string;
  role: UserRole;
  created_at: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  total_invoiced: number;
  total_paid: number;
  created_at: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  client_id: string;
  client_name: string;
  status: InvoiceStatus;
  issue_date: string;
  due_date: string;
  items: InvoiceItem[];
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  total: number;
  notes: string;
  is_recurring: boolean;
  recurring_interval: string;
  created_at: string;
}

export interface TeamMember {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url: string;
  joined_at: string;
}

export interface PricingPlan {
  id: PlanTier;
  name: string;
  price: number;
  seats: number;
  invoice_limit: number;
  features: string[];
}

export interface DashboardStats {
  total_revenue: number;
  outstanding: number;
  overdue: number;
  total_clients: number;
  invoices_sent: number;
  paid_this_month: number;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}
