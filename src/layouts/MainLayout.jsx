import React from 'react';
import Profile from '../components/Profile/Profile';
import { ChevronLeft, User } from 'lucide-react';

export default function MainLayout({ children, user, onLogout, currentMenu, setCurrentMenu }) {
  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      backgroundColor: '#f8fafc',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* SIDEBAR */}
      <div style={{ width: '280px', flexShrink: 0, backgroundColor: '#ffffff', borderRight: '1px solid #e2e8f0' }}>
        <Profile 
          activeMenu={currentMenu} 
          onNavigate={setCurrentMenu} 
          onLogout={onLogout} 
        />
      </div>
      
      {/* HEADER - CONTENT */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {/* THANH HEADER ĐIỀU HƯỚNG */}
        <header style={{ 
          height: '64px', 
          backgroundColor: '#ffffff', 
          borderBottom: '1px solid #e2e8f0', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          padding: '0 1.5rem' 
        }}>
          <button style={{ 
            background: '#ffffff', 
            border: '1px solid #e2e8f0', 
            borderRadius: '8px', 
            width: '36px', 
            height: '36px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            cursor: 'pointer',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}>
            <ChevronLeft size={20} color="#0f172a" />
          </button>

          {/* User Badge */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            background: '#ffffff', 
            border: '1px solid #e2e8f0', 
            padding: '0.4rem 1rem 0.4rem 0.5rem', 
            borderRadius: '8px',
            boxShadow: '0 1px 2px rgba(0,0,0,0.03)'
          }}>
            <div style={{ 
              background: '#164e42', 
              color: '#ffea00', 
              borderRadius: '6px', 
              width: '28px', 
              height: '28px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              <User size={16} strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#164e42' }}>
              {user?.name?.toUpperCase() || 'USER'}
            </span>
          </div>
        </header>

        {/* VÙNG NỘI DUNG THAY ĐỔI */}
        <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}