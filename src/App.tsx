/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Store from './components/Store';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

type View = 'store' | 'admin-login' | 'admin-dashboard';

export default function App() {
  const [view, setView] = useState<View>('store');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const session = localStorage.getItem('admin_session');
    if (session === 'active') {
      setIsAdminAuthenticated(true);
    }
  }, []);

  const handleAdminLogin = (password: string) => {
    // In a real app, this would be a Supabase Auth call
    if (password === 'admin123') {
      setIsAdminAuthenticated(true);
      localStorage.setItem('admin_session', 'active');
      setView('admin-dashboard');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    localStorage.removeItem('admin_session');
    setView('store');
  };

  const handleAdminClick = () => {
    if (isAdminAuthenticated) {
      setView('admin-dashboard');
    } else {
      setView('admin-login');
    }
  };

  return (
    <>
      {view === 'store' && (
        <Store onAdminClick={handleAdminClick} />
      )}
      
      {view === 'admin-login' && (
        <AdminLogin onLogin={handleAdminLogin} />
      )}
      
      {view === 'admin-dashboard' && isAdminAuthenticated && (
        <AdminDashboard onLogout={handleAdminLogout} />
      )}

      {/* Back to Store button for Admin Login */}
      {view === 'admin-login' && (
        <button 
          onClick={() => setView('store')}
          className="fixed bottom-8 left-8 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 shadow-lg hover:bg-slate-50 transition-all z-50"
        >
          ← Back to Store
        </button>
      )}
    </>
  );
}
