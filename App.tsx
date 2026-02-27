
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Truck, 
  Wallet, 
  BarChart3, 
  Settings as SettingsIcon,
  LogOut,
  Menu,
  ShoppingCart as PurchaseIcon,
  Zap,
  Sparkles,
  RotateCcw,
  ClipboardList
} from 'lucide-react';
import { View, AppSettings } from './types';
import { db } from './db';

import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Sales from './pages/Sales';
import Customers from './pages/Customers';
import Suppliers from './pages/Suppliers';
import Debts from './pages/Debts';
import Reports from './pages/Reports';
import SettingsPage from './pages/Settings';
import Purchases from './pages/Purchases';
import Login from './pages/Login';
import AIAssistant from './pages/AIAssistant';
import Returns from './pages/Returns';
import Audits from './pages/Audits';
import UsersPage from './pages/Users';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(db.isLoggedIn());
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(db.getSettings());

  useEffect(() => {
    if (isLoggedIn) {
      db.autoBackup(); // Run auto-backup on app load
      
      const handleBeforeUnload = () => {
        db.autoBackup();
      };
      window.addEventListener('beforeunload', handleBeforeUnload);

      const currentSettings = db.getSettings();
      setSettings(currentSettings);
      document.documentElement.style.setProperty('--glass-blur', `${currentSettings.glassBlur}px`);
      document.documentElement.style.setProperty('--glass-opacity', `${currentSettings.glassOpacity}`);
      document.body.style.fontFamily = `"${currentSettings.fontFamily}", sans-serif`;

      return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (isLoggedIn) {
      const currentSettings = db.getSettings();
      setSettings(currentSettings);
    }
  }, [currentView]);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const menuItems = [
    { id: View.DASHBOARD, label: 'لوحة التحكم', icon: LayoutDashboard, roles: ['admin', 'sales', 'inventory'] },
    { id: View.SALES, label: 'نقطة البيع', icon: ShoppingCart, roles: ['admin', 'sales'] },
    { id: View.PURCHASES, label: 'المشتريات', icon: PurchaseIcon, roles: ['admin', 'inventory'] },
    { id: View.PRODUCTS, label: 'المخزون', icon: Package, roles: ['admin', 'inventory'] },
    { id: View.AUDITS, label: 'محاضر الجرد', icon: ClipboardList, roles: ['admin', 'inventory'] },
    { id: View.CUSTOMERS, label: 'العملاء', icon: Users, roles: ['admin', 'sales'] },
    { id: View.SUPPLIERS, label: 'الموردين', icon: Truck, roles: ['admin', 'inventory'] },
    { id: View.DEBTS, label: 'الديون والتحصيل', icon: Wallet, roles: ['admin', 'sales'] },
    { id: View.RETURNS, label: 'المرتجعات', icon: RotateCcw, roles: ['admin', 'sales', 'inventory'] },
    { id: View.REPORTS, label: 'التقارير', icon: BarChart3, roles: ['admin'] },
    { id: View.AI_ASSISTANT, label: 'المساعد الذكي', icon: Sparkles, roles: ['admin'] },
    { id: View.USERS, label: 'المستخدمين', icon: Users, roles: ['admin'] },
    { id: View.SETTINGS, label: 'الإعدادات', icon: SettingsIcon, roles: ['admin'] },
  ];

  const currentUser = db.getCurrentUser();
  const filteredMenuItems = menuItems.filter(item => item.roles.includes(currentUser?.role || 'sales'));

  const handleLogout = () => {
    db.setCurrentUser(null);
    setIsLoggedIn(false);
  };

  const refreshSettings = () => {
    const currentSettings = db.getSettings();
    setSettings(currentSettings);
  };

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD: return <Dashboard />;
      case View.PRODUCTS: return <Products />;
      case View.SALES: return <Sales settings={settings} />;
      case View.PURCHASES: return <Purchases settings={settings} />;
      case View.CUSTOMERS: return <Customers />;
      case View.SUPPLIERS: return <Suppliers />;
      case View.DEBTS: return <Debts />;
      case View.RETURNS: return <Returns />;
      case View.AUDITS: return <Audits />;
      case View.USERS: return <UsersPage />;
      case View.REPORTS: return <Reports />;
      case View.AI_ASSISTANT: return <AIAssistant />;
      case View.SETTINGS: return <SettingsPage onUpdate={refreshSettings} />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-transparent">
      {sidebarOpen && <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <aside className={`fixed lg:static inset-y-0 right-0 z-50 w-72 glass-card transition-all duration-500 transform ${sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'} border-l border-white/10 flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)]`}>
        <div className="p-8 flex-1 overflow-y-auto scrollbar-none">
          <div className="flex flex-col items-center mb-10 gap-3 group cursor-pointer">
            <div className="w-24 h-24 bg-gradient-to-br from-white/10 to-white/5 rounded-[2.5rem] border border-white/20 p-3 shadow-2xl overflow-hidden transition-all duration-500 group-hover:scale-105 group-hover:rotate-3">
               {settings.logo && <img src={settings.logo} className="w-full h-full object-contain filter drop-shadow-md" alt="Logo" />}
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-black tracking-tighter">
                <span className="text-blue-400">تكنو</span>سمارت
              </h1>
              <div className="flex items-center justify-center gap-1 mt-1">
                 <Zap size={10} className="text-yellow-400 fill-yellow-400" />
                 <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Premium POS</span>
              </div>
            </div>
          </div>
          
          <nav className="space-y-1.5">
            {filteredMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setCurrentView(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-[1.5rem] transition-all duration-300 relative overflow-hidden group ${currentView === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
              >
                {currentView === item.id && <div className="absolute right-0 top-0 w-1 h-full bg-white/30"></div>}
                <item.icon size={20} className={`${currentView === item.id ? 'scale-110' : 'group-hover:scale-110 transition-transform'}`} />
                <span className="font-bold text-sm">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-8 border-t border-white/5 bg-black/10 space-y-4">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">System Ready</span>
            </div>
            <span className="text-[10px] font-bold text-blue-400/50">v2.5 PRO</span>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-4 px-6 py-4 text-red-400 hover:bg-red-500/10 rounded-2xl transition-all font-black text-sm group">
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="glass-card m-6 p-6 rounded-[2.5rem] flex items-center justify-between no-print border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none"></div>
          
          <div className="flex items-center gap-4 relative z-10">
            <button className="lg:hidden p-3 bg-white/5 rounded-2xl text-gray-400 hover:bg-white/10 transition-all" onClick={() => setSidebarOpen(true)}>
              <Menu size={22} />
            </button>
            <div className="flex flex-col">
              <h2 className="text-2xl font-black hidden sm:block tracking-tight">
                {filteredMenuItems.find(i => i.id === currentView)?.label}
              </h2>
              <p className="text-[10px] font-bold text-gray-500 hidden sm:block uppercase tracking-widest">{settings.companyName}</p>
            </div>
          </div>

          <div className="flex items-center gap-6 relative z-10">
             <div className="text-left hidden md:block" dir="ltr">
               <p className="text-base font-black text-blue-400 tracking-tighter">{db.toArabicNumbers(new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }))}</p>
               <div className="flex items-center justify-end gap-2 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">System Online</span>
               </div>
             </div>
             <div className="w-14 h-14 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center p-3 shadow-[0_10px_30px_rgba(59,130,246,0.3)] border border-white/20 hover:rotate-12 transition-transform cursor-pointer">
                <LayoutDashboard size={24} className="text-white" />
             </div>
          </div>
        </header>

        <div className="flex-1 p-6 lg:px-10 lg:pb-10 overflow-auto scrollbar-thin scrollbar-thumb-white/10">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
