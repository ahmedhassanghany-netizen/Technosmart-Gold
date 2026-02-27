
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  cost: number;
  quantity: number;
  category: string;
  minStock: number;
  openingQuantity?: number;
  openingCost?: number;
  lastSoldDate?: string;
  image?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  balance: number; // Positive means customer owes us (debt), Negative means credit
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  description?: string;
}

export interface SaleItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
}

export interface Sale {
  id: string;
  date: string;
  customerId: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'credit';
}

export interface Purchase {
  id: string;
  date: string;
  supplierId: string;
  items: SaleItem[];
  total: number;
}

export interface Return {
  id: string;
  date: string;
  type: 'sale' | 'purchase';
  originalId: string; // Sale ID or Purchase ID
  items: SaleItem[];
  total: number;
  note?: string;
}

export type Role = 'admin' | 'sales' | 'inventory';

export interface User {
  id: string;
  username: string;
  password: string;
  role: Role;
  name: string;
}

export interface AppSettings {
  companyName: string;
  address: string;
  phone: string;
  taxRate: number;
  currency: string;
  managerPhone: string;
  logo?: string;
  invoiceLayout: 'standard' | 'modern' | 'compact';
  invoiceFooter: string;
  invoiceColor: string;
  fontFamily: string;
  glassBlur: number;
  glassOpacity: number;
  whatsappTemplates: {
    invoice: string;
    greeting: string;
    debtAlert: string;
    creditNote: string;
    debitNote: string;
  };
}

export interface DebtPayment {
  id: string;
  date: string;
  customerId: string;
  amount: number;
  note: string;
}

export interface StockAdjustment {
  id: string;
  date: string;
  productId: string;
  type: 'increase' | 'decrease';
  quantity: number;
  reason: 'damage' | 'expired' | 'entry_error' | 'physical_count' | 'other';
  note?: string;
}

export interface InventoryHistoryItem {
  date: string;
  type: 'sale' | 'purchase' | 'sale_return' | 'purchase_return' | 'adjustment' | 'opening';
  referenceId: string;
  quantityChange: number;
  remainingStock: number;
  cost?: number;
  price?: number;
}

export interface InventoryAuditItem {
  productId: string;
  name: string;
  systemCount: number;
  physicalCount: number;
  variance: number;
  varianceValue: number;
  cost: number;
}

export interface InventoryAudit {
  id: string;
  date: string;
  auditorName: string;
  category?: string;
  items: InventoryAuditItem[];
  totalShortage: number;
  totalSurplus: number;
  netVariance: number;
  status: 'draft' | 'committed';
}

export enum View {
  DASHBOARD = 'dashboard',
  PRODUCTS = 'products',
  SALES = 'sales',
  CUSTOMERS = 'customers',
  SUPPLIERS = 'suppliers',
  PURCHASES = 'purchases',
  DEBTS = 'debts',
  REPORTS = 'reports',
  SETTINGS = 'settings',
  AI_ASSISTANT = 'ai_assistant',
  RETURNS = 'returns',
  AUDITS = 'audits',
  USERS = 'users'
}
