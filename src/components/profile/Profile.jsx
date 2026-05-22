import React from 'react';
import styles from './Profile.module.css';
import { 
  AlignJustify, Check, Network, Landmark, FileText,
  Settings, HelpCircle, Power 
} from 'lucide-react';

export default function Profile({ activeMenu, onNavigate, onLogout }) {
  return (
    <div className={styles.sidebar}>
      
      {/* HEADER LOGO */}
      <div className={styles.header}>
        <div className={styles.brand} onClick={() => onNavigate('home')} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          <img 
            src="/etechs-logo.png" 
            alt="ETECHS" 
            style={{ 
              width: '40px', 
              minWidth: '40px',
              height: '40px', 
              objectFit: 'contain' 
            }} 
          />
          
          <span className={styles.brandName} style={{ fontSize: '1.5rem', fontWeight: '900', color: '#000', margin: 0 }}>
            ETECHS
          </span>
        </div>
      </div>
      
      <div className={styles.dividerMain}></div>

      {/* MENU CHÍNH */}
      <div className={styles.menuContainer}>
        <div className={styles.menuGroup}>
          <p className={styles.groupLabel}>CHUNG</p>
          <MenuItem 
            icon={<AlignJustify size={18} strokeWidth={2.5} />} 
            text="Trang chủ" 
            active={activeMenu === 'home'} 
            onClick={() => onNavigate('home')} 
          />
        </div>

        <div className={styles.menuGroup}>
          <p className={styles.groupLabel}>CHỨC NĂNG</p>
          <MenuItem icon={<Check size={18} strokeWidth={3} />} text="Tạo đề nhanh" active={activeMenu === 'quick_exam'} onClick={() => onNavigate('quick_exam')} />
          <MenuItem icon={<Check size={18} strokeWidth={3} />} text="Tạo đề cương" active={activeMenu === 'outline'} onClick={() => onNavigate('outline')} />
          <MenuItem icon={<Network size={18} strokeWidth={2} />} text="Tạo đề với ma trận" active={activeMenu === 'matrix'} onClick={() => onNavigate('matrix')} />
          <MenuItem icon={<Landmark size={18} strokeWidth={2} />} text="Ngân hàng câu hỏi" active={activeMenu === 'bank'} onClick={() => onNavigate('bank')} />
          <MenuItem icon={<FileText size={18} strokeWidth={2} />} text="Chương trình GDPT" active={activeMenu === 'curriculum'} onClick={() => onNavigate('curriculum')} />
        </div>
      </div>

      <div className={styles.dividerMain}></div>

      {/* FOOTER */}
      <div className={styles.footer}>
        <button className={styles.footerItem}><Settings size={18}/> <span>Cài đặt</span></button>
        <button className={styles.footerItem} onClick={() => onNavigate('guide')}>
          <HelpCircle size={18}/> <span>Hướng dẫn</span>
        </button>


        <button className={`${styles.footerItem} ${styles.logout}`} onClick={onLogout}>
          <Power size={18} strokeWidth={2.5} /> <span>Đăng xuất</span>
        </button>
      </div>
      
    </div>
  );
}

const MenuItem = ({ icon, text, active, onClick }) => (
  <button className={`${styles.menuItem} ${active ? styles.active : ''}`} onClick={onClick}>
    <span className={styles.icon}>{icon}</span>
    <span className={styles.text}>{text}</span>
  </button>
);