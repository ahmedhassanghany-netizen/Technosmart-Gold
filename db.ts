
import { Product, Customer, Supplier, Sale, Purchase, AppSettings, DebtPayment, Return, StockAdjustment, InventoryHistoryItem, User, InventoryAudit } from './types';

const STORAGE_KEYS = {
  PRODUCTS: 'ts_products',
  CUSTOMERS: 'ts_customers',
  SUPPLIERS: 'ts_suppliers',
  SALES: 'ts_sales',
  PURCHASES: 'ts_purchases',
  SETTINGS: 'ts_settings',
  DEBTS: 'ts_debt_payments',
  RETURNS: 'ts_returns',
  ADJUSTMENTS: 'ts_adjustments',
  AUTH: 'ts_auth',
  LAST_BACKUP: 'ts_last_backup',
  AUDITS: 'ts_audits',
  USERS: 'ts_users',
  CURRENT_USER: 'ts_current_user'
};

/** 
 * الشعار الجديد: تصميم زجاجي ثلاثي الأبعاد يحاكي صورة "Technosmat"
 * يعتمد على تدرجات الفضة البلاتينية وانعكاسات الكريستال
 */
const DEFAULT_LOGO = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cdefs%3E%3ClinearGradient id='glass' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23ffffff;stop-opacity:0.8' /%3E%3Cstop offset='100%25' style='stop-color:%23c0c0c0;stop-opacity:0.3' /%3E%3C/linearGradient%3E%3ClinearGradient id='silver' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23e5e7eb;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%239ca3af;stop-opacity:1' /%3E%3C/linearGradient%3E%3Cfilter id='glow'%3E%3CfeGaussianBlur stdDeviation='2' result='blur'/%3E%3CfeComposite in='SourceGraphic' in2='blur' operator='over'/%3E%3C/filter%3E%3C/defs%3E%3Crect width='86' height='86' x='7' y='7' rx='22' fill='url(%23glass)' stroke='%23ffffff' stroke-width='1.5' /%3E%3Cpath d='M25 70 V40 H35 V70 Z M40 70 V30 H50 V70 Z M55 70 V20 H65 V70 Z' fill='url(%23silver)' opacity='0.6' /%3E%3Cpath d='M20 65 L45 45 L55 50 L80 20' fill='none' stroke='%233b82f6' stroke-width='6' stroke-linecap='round' stroke-linejoin='round' filter='url(%23glow)' /%3E%3Cpath d='M20 65 L45 45 L55 50 L80 20' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' opacity='0.8' /%3E%3Ctext x='50' y='55' font-family='Arial' font-size='32' fill='%23ffffff' font-weight='900' text-anchor='middle' style='filter:drop-shadow(0px 2px 4px rgba(0,0,0,0.3))'%3ET%3C/text%3E%3C/svg%3E`;

const defaultSettings: AppSettings = {
  companyName: 'تكنوسمارت POS',
  address: 'القاهرة، مصر',
  phone: '0123456789',
  taxRate: 14,
  currency: 'ج.م',
  managerPhone: '0123456789',
  invoiceLayout: 'standard',
  invoiceFooter: 'شكراً لتعاملكم مع تكنوسمارت - نظام نقاط البيع الذكي',
  invoiceColor: '#3b82f6',
  fontFamily: 'Cairo',
  glassBlur: 16,
  glassOpacity: 0.08,
  logo: DEFAULT_LOGO,
  whatsappTemplates: {
    invoice: "*🧾 فاتورة مبيعات جديدة - تكنوسمارت*\n\n*رقم الفاتورة:* #{id}\n*التاريخ:* {date}\n*العميل:* {customer}\n*المبلغ الإجمالي:* {total} {currency}\n\nشكراً لثقتكم بنا ✨",
    greeting: "*🎊 تهنئة خاصة من تكنوسمارت*\n\nعزيزي العميل {customer}،\nيسعدنا تواصلكم المستمر معنا، نتمنى لكم يوماً سعيداً ✨",
    debtAlert: "*⚠️ تذكير بسداد مستحقات مالية*\n\nعزيزي العميل {customer}،\nنود تذكيركم بأن رصيدكم الحالي هو *{balance} {currency}*.\nيرجى التكرم بالسداد في أقرب وقت. شكراً لتفهمكم 🙏",
    creditNote: "*🔄 إشعار دائن (مرتجع مبيعات) - تكنوسمارت*\n\nعزيزي العميل {customer}،\nتم استلام مرتجع للفاتورة رقم #{originalId}.\n*المبلغ المرتجع:* {total} {currency}\nتم تحديث رصيدكم. شكراً لكم.",
    debitNote: "*🔄 إشعار مدين (مرتجع مشتريات) - تكنوسمارت*\n\nالسيد المورد {supplier}،\nتم إرجاع أصناف من الفاتورة رقم #{originalId}.\n*المبلغ المستحق:* {total} {currency}\nيرجى تحديث الحساب. شكراً لكم."
  }
};

export const db = {
  toArabicNumbers: (num: string | number): string => {
    const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num.toString().replace(/\d/g, (d) => arabicNumbers[parseInt(d)]);
  },

  getProducts: (): Product[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || '[]'),
  saveProducts: (products: Product[]) => localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products)),
  
  getCustomers: (): Customer[] => {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOMERS) || '[]');
    if (data.length === 0) {
      const guest = { id: 'guest', name: 'عميل نقدي', phone: '-', email: '-', address: '-', balance: 0 };
      localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify([guest]));
      return [guest];
    }
    return data;
  },
  saveCustomers: (customers: Customer[]) => localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers)),

  getSuppliers: (): Supplier[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.SUPPLIERS) || '[]'),
  saveSuppliers: (suppliers: Supplier[]) => localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(suppliers)),

  getSales: (): Sale[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.SALES) || '[]'),
  saveSales: (sales: Sale[]) => {
    localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
    const products = db.getProducts();
    const latestSale = sales[sales.length - 1];
    if (latestSale) {
      latestSale.items.forEach(item => {
        const pIndex = products.findIndex(p => p.id === item.productId);
        if (pIndex !== -1) {
          products[pIndex].lastSoldDate = latestSale.date;
        }
      });
      db.saveProducts(products);
    }
  },

  getPurchases: (): Purchase[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.PURCHASES) || '[]'),
  savePurchases: (purchases: Purchase[]) => {
    localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify(purchases));
    const products = db.getProducts();
    const latestPurchase = purchases[purchases.length - 1];
    if (latestPurchase) {
      latestPurchase.items.forEach(item => {
        const pIndex = products.findIndex(p => p.id === item.productId);
        if (pIndex !== -1) {
          const p = products[pIndex];
          const currentQty = p.quantity - item.quantity;
          const currentTotalCost = currentQty * p.cost;
          const newTotalCost = item.quantity * item.price;
          const totalQty = p.quantity;
          if (totalQty > 0) {
            p.cost = (currentTotalCost + newTotalCost) / totalQty;
          } else {
            p.cost = item.price;
          }
        }
      });
      db.saveProducts(products);
    }
  },

  adjustStock: (adj: StockAdjustment) => {
    const adjustments = db.getStockAdjustments();
    const products = db.getProducts();
    const pIndex = products.findIndex(p => p.id === adj.productId);
    if (pIndex !== -1) {
      if (adj.type === 'increase') {
        products[pIndex].quantity += adj.quantity;
      } else {
        products[pIndex].quantity -= adj.quantity;
      }
      adjustments.push(adj);
      db.saveStockAdjustments(adjustments);
      db.saveProducts(products);
    }
  },

  getDebtPayments: (): DebtPayment[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.DEBTS) || '[]'),
  saveDebtPayments: (payments: DebtPayment[]) => localStorage.setItem(STORAGE_KEYS.DEBTS, JSON.stringify(payments)),

  getStockAdjustments: (): StockAdjustment[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.ADJUSTMENTS) || '[]'),
  saveStockAdjustments: (adjustments: StockAdjustment[]) => localStorage.setItem(STORAGE_KEYS.ADJUSTMENTS, JSON.stringify(adjustments)),

  getReturns: (): Return[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.RETURNS) || '[]'),
  saveReturns: (returns: Return[]) => localStorage.setItem(STORAGE_KEYS.RETURNS, JSON.stringify(returns)),

  getAudits: (): InventoryAudit[] => JSON.parse(localStorage.getItem(STORAGE_KEYS.AUDITS) || '[]'),
  saveAudits: (audits: InventoryAudit[]) => localStorage.setItem(STORAGE_KEYS.AUDITS, JSON.stringify(audits)),

  getUsers: (): User[] => {
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!users) {
      const defaultAdmin: User = {
        id: 'admin-1',
        username: 'admin',
        password: 'de70fa60cac227cbc13270a26ccde291af94df086959f0958122aedf154d90b5', // hashed password for 'pop'
        role: 'admin',
        name: 'المدير العام'
      };
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([defaultAdmin]));
      return [defaultAdmin];
    }
    return JSON.parse(users);
  },
  saveUsers: (users: User[]) => localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users)),

  getCurrentUser: (): User | null => {
    const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  },
  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      localStorage.setItem(STORAGE_KEYS.AUTH, 'false');
    }
  },

  commitAudit: (auditId: string) => {
    const audits = db.getAudits();
    const auditIndex = audits.findIndex(a => a.id === auditId);
    if (auditIndex === -1 || audits[auditIndex].status === 'committed') return;

    const audit = audits[auditIndex];
    const products = db.getProducts();
    const adjustments: StockAdjustment[] = [];

    audit.items.forEach(item => {
      const pIndex = products.findIndex(p => p.id === item.productId);
      if (pIndex !== -1 && item.variance !== 0) {
        products[pIndex].quantity = item.physicalCount;
        adjustments.push({
          id: `AUDIT-ADJ-${audit.id}-${item.productId}`,
          date: new Date().toISOString(),
          productId: item.productId,
          type: item.variance > 0 ? 'increase' : 'decrease',
          quantity: Math.abs(item.variance),
          reason: 'physical_count',
          note: `تسوية جرد محضر رقم ${audit.id}`
        });
      }
    });

    audits[auditIndex].status = 'committed';
    db.saveAudits(audits);
    db.saveProducts(products);
    
    const existingAdjustments = db.getStockAdjustments();
    db.saveStockAdjustments([...existingAdjustments, ...adjustments]);
  },

  addReturn: (ret: Return) => {
    const returns = db.getReturns();
    const products = db.getProducts();
    const customers = db.getCustomers();
    const suppliers = db.getSuppliers();

    // Update stock
    ret.items.forEach(item => {
      const pIndex = products.findIndex(p => p.id === item.productId);
      if (pIndex !== -1) {
        if (ret.type === 'sale') {
          products[pIndex].quantity += item.quantity;
        } else {
          products[pIndex].quantity -= item.quantity;
        }
      }
    });

    // Update balances
    if (ret.type === 'sale') {
      const sale = db.getSales().find(s => s.id === ret.originalId);
      if (sale && sale.paymentMethod === 'credit') {
        const cIndex = customers.findIndex(c => c.id === sale.customerId);
        if (cIndex !== -1) {
          customers[cIndex].balance -= ret.total;
        }
      }
    } else {
      // Purchase returns usually reduce debt to supplier or increase cash
      // For simplicity, we'll just track the return record
    }

    returns.push(ret);
    db.saveReturns(returns);
    db.saveProducts(products);
    db.saveCustomers(customers);
  },

  getItemHistory: (productId: string): InventoryHistoryItem[] => {
    const history: InventoryHistoryItem[] = [];
    const products = db.getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return [];

    // 1. Opening Stock
    if (product.openingQuantity) {
      history.push({
        date: '2024-01-01T00:00:00Z', // Placeholder for start of year
        type: 'opening',
        referenceId: 'OPENING',
        quantityChange: product.openingQuantity,
        remainingStock: product.openingQuantity,
        cost: product.openingCost
      });
    }

    // 2. Purchases
    db.getPurchases().forEach(pur => {
      const item = pur.items.find(i => i.productId === productId);
      if (item) {
        history.push({
          date: pur.date,
          type: 'purchase',
          referenceId: pur.id,
          quantityChange: item.quantity,
          remainingStock: 0, // Will calculate later
          cost: item.price
        });
      }
    });

    // 3. Sales
    db.getSales().forEach(s => {
      const item = s.items.find(i => i.productId === productId);
      if (item) {
        history.push({
          date: s.date,
          type: 'sale',
          referenceId: s.id,
          quantityChange: -item.quantity,
          remainingStock: 0,
          price: item.price
        });
      }
    });

    // 4. Returns
    db.getReturns().forEach(r => {
      const item = r.items.find(i => i.productId === productId);
      if (item) {
        history.push({
          date: r.date,
          type: r.type === 'sale' ? 'sale_return' : 'purchase_return',
          referenceId: r.id,
          quantityChange: r.type === 'sale' ? item.quantity : -item.quantity,
          remainingStock: 0
        });
      }
    });

    // 5. Adjustments
    db.getStockAdjustments().forEach(adj => {
      if (adj.productId === productId) {
        history.push({
          date: adj.date,
          type: 'adjustment',
          referenceId: adj.id,
          quantityChange: adj.type === 'increase' ? adj.quantity : -adj.quantity,
          remainingStock: 0
        });
      }
    });

    // Sort by date and calculate running total
    history.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    let runningTotal = 0;
    history.forEach(item => {
      runningTotal += item.quantityChange;
      item.remainingStock = runningTotal;
    });

    return history.reverse(); // Latest first
  },

  getInventoryValuation: () => {
    const products = db.getProducts();
    const sales = db.getSales();
    const purchases = db.getPurchases();
    const returns = db.getReturns();

    return products.map(p => {
      const opening = p.openingQuantity || 0;
      const bought = purchases.reduce((acc, pur) => {
        const item = pur.items.find(i => i.productId === p.id);
        return acc + (item?.quantity || 0);
      }, 0);
      const sold = sales.reduce((acc, s) => {
        const item = s.items.find(i => i.productId === p.id);
        return acc + (item?.quantity || 0);
      }, 0);
      const returnedSales = returns.filter(r => r.type === 'sale').reduce((acc, r) => {
        const item = r.items.find(i => i.productId === p.id);
        return acc + (item?.quantity || 0);
      }, 0);
      const returnedPurchases = returns.filter(r => r.type === 'purchase').reduce((acc, r) => {
        const item = r.items.find(i => i.productId === p.id);
        return acc + (item?.quantity || 0);
      }, 0);

      const bookQuantity = opening + bought - sold + returnedSales - returnedPurchases;
      
      return {
        ...p,
        bookQuantity,
        valuation: bookQuantity * p.cost
      };
    });
  },

  getSettings: (): AppSettings => {
    const s = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return s ? { ...defaultSettings, ...JSON.parse(s) } : defaultSettings;
  },
  saveSettings: (settings: AppSettings) => localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings)),

  isLoggedIn: (): boolean => !!localStorage.getItem(STORAGE_KEYS.CURRENT_USER),
  setLoggedIn: (status: boolean) => localStorage.setItem(STORAGE_KEYS.AUTH, status.toString()),

  getLastBackupDate: (): string | null => localStorage.getItem(STORAGE_KEYS.LAST_BACKUP),

  autoBackup: () => {
    const data = {
      products: db.getProducts(),
      customers: db.getCustomers(),
      suppliers: db.getSuppliers(),
      sales: db.getSales(),
      purchases: db.getPurchases(),
      returns: db.getReturns(),
      adjustments: db.getStockAdjustments(),
      payments: db.getDebtPayments(),
      settings: db.getSettings(),
      audits: db.getAudits(),
      users: db.getUsers()
    };
    localStorage.setItem('ts_backup_data', JSON.stringify(data));
    localStorage.setItem(STORAGE_KEYS.LAST_BACKUP, new Date().toISOString());
    console.log('Auto-backup completed at:', new Date().toLocaleString());
  },

  exportAll: () => {
    const data = {
      products: db.getProducts(),
      customers: db.getCustomers(),
      suppliers: db.getSuppliers(),
      sales: db.getSales(),
      purchases: db.getPurchases(),
      returns: db.getReturns(),
      adjustments: db.getStockAdjustments(),
      payments: db.getDebtPayments(),
      settings: db.getSettings(),
      audits: db.getAudits(),
      users: db.getUsers()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `technosmart_backup.json`;
    a.click();
  },

  importAll: (json: string) => {
    try {
      const data = JSON.parse(json);
      if (data.products) db.saveProducts(data.products);
      if (data.customers) db.saveCustomers(data.customers);
      if (data.suppliers) db.saveSuppliers(data.suppliers);
      if (data.sales) db.saveSales(data.sales);
      if (data.purchases) db.savePurchases(data.purchases);
      if (data.returns) db.saveReturns(data.returns);
      if (data.adjustments) db.saveStockAdjustments(data.adjustments);
      if (data.payments) db.saveDebtPayments(data.payments);
      if (data.settings) db.saveSettings(data.settings);
      if (data.audits) db.saveAudits(data.audits);
      if (data.users) db.saveUsers(data.users);
      return true;
    } catch (e) {
      return false;
    }
  },

  clearAllData: () => {
    if (confirm('هل أنت متأكد من مسح كافة البيانات؟')) {
      Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
      window.location.reload();
    }
  }
};
