import React from 'react';
import styles from './Profile.module.css';
import { 
  Command, 
  LayoutGrid, 
  Folder, 
  Zap, 
  FileText, 
  LogOut, 
  ChevronLeft, 
  User 
} from 'lucide-react';

export default function Profile({ user, onLogout, activeMenu, onNavigate }) {
  return (
    <div className={styles.sidebar}>
      
      {/* HEADER: LOGO VÀ NÚT THU GỌN (BACKWARD) */}
      <div className={styles.header}>
        <div className={styles.brand} onClick={() => onNavigate('home')}>
          <div className={styles.logoIcon}>
            <Command size={20} strokeWidth={2.5} /> 
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>AI EXAM</span>
            <span className={styles.brandSub}>OPERATIONS</span>
          </div>
        </div>
        <button className={styles.btnCollapse}>
          <ChevronLeft size={16} strokeWidth={2} />
        </button>
      </div>

      {/* MENU CONTAINER */}
      <div className={styles.menuContainer}>
        <div className={styles.menuGroup}>
          <p className={styles.groupLabel}>CHUNG</p>
          <button 
            onClick={() => onNavigate('home')} 
            className={`${styles.menuItem} ${activeMenu === 'home' ? styles.menuItemActive : ''}`}
          >
            <LayoutGrid size={18} className={styles.menuIcon} />
            <span>Dashboard</span>
          </button>
        </div>

        <div className={styles.menuGroup}>
          <p className={styles.groupLabel}>DỰ ÁN</p>
          <button 
            onClick={() => onNavigate('documents')} 
            className={`${styles.menuItem} ${activeMenu === 'documents' ? styles.menuItemActive : ''}`}
          >
            <Folder size={18} className={styles.menuIcon} />
            <span>Kho dữ liệu</span>
          </button>
          <button 
            onClick={() => onNavigate('create_exam')} 
            className={`${styles.menuItem} ${activeMenu === 'create_exam' ? styles.menuItemActive : ''}`}
          >
            <Zap size={18} className={styles.menuIcon} />
            <span>Tạo đề thi AI</span>
          </button>
          <button 
            onClick={() => onNavigate('exam')} 
            className={`${styles.menuItem} ${activeMenu === 'exam' ? styles.menuItemActive : ''}`}
          >
            <FileText size={18} className={styles.menuIcon} />
            <span>Quản lý đề thi</span>
          </button>
        </div>
      </div>

      {/* FOOTER: CHỈ CÒN USER CARD VÀ NÚT ĐĂNG XUẤT */}
      <div className={styles.footer}>
        <div className={styles.userCard}>
          <div className={styles.userAvatar}>
             <User size={18} color="#0f172a" strokeWidth={2} />
          </div>
          <div className={styles.userInfo}>
            <p className={styles.userName}>{user.name}</p>
            <p className={styles.userEmail}>{user.email}</p>
          </div>
        </div>

        <button onClick={onLogout} className={styles.btnLogout}>
          <LogOut size={18} strokeWidth={2} />
          <span>Đăng xuất</span>
        </button>
      </div>
      
    </div>
  );
}