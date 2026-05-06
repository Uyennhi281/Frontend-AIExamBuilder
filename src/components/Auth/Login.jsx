import React, { useState } from 'react';
import styles from './Auth.module.css';
import { Mail, Lock } from 'lucide-react';

export default function Login({ onLoginSuccess, onSwitch }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Logic kiểm tra tài khoản Admin (Đã được vá lỗi để nhận diện đúng)
    const isAdmin = email === 'admin@admin.com' || email.includes('_admin@etechs.com');
    
    onLoginSuccess({
      name: isAdmin ? 'Quản lý ETECHS' : email.split('@')[0],
      role: isAdmin ? 'admin' : 'user', // Trả về 'admin' để App.jsx đẩy sang giao diện Đen xanh
      email: email
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      
      {/* KHU VỰC LOGO ETECHS NẰM GIỮA */}
      <div className={styles.logoContainerCenter}>
        <img src="/etechs-logo.png" alt="ETECHS" className={styles.logoImage} />
        <h1 className={styles.logoText}>ETECHS</h1>
      </div>

      {/* Ô NHẬP EMAIL */}
      <div className={styles.formGroup}>
        <label className={styles.label}>Địa chỉ Email</label>
        <div className={styles.inputWrapper}>
          <Mail size={18} className={styles.inputIcon} />
          <input 
            type="email" 
            placeholder="Abcd@gmail.com" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            className={styles.input} 
          />
        </div>
      </div>

      {/* Ô NHẬP MẬT KHẨU */}
      <div className={styles.formGroup}>
        <label className={styles.label}>Mật khẩu</label>
        <div className={styles.inputWrapper}>
          <Lock size={18} className={styles.inputIcon} />
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            className={styles.input} 
          />
        </div>
      </div>

      {/* LƯU ĐĂNG NHẬP & QUÊN MẬT KHẨU */}
      <div className={styles.optionsRow}>
        <label className={styles.checkboxGroup}>
          <input type="checkbox" className={styles.checkbox} />
          <span>Ghi nhớ đăng nhập</span>
        </label>
        <span className={styles.forgotLink}>Quên mật khẩu?</span>
      </div>

      {/* NÚT ĐĂNG NHẬP */}
      <button type="submit" className={styles.btnSubmit}>
        ĐĂNG NHẬP
      </button>

      {/* CHUYỂN SANG ĐĂNG KÝ */}
      <div className={styles.switchText}>
        Chưa có tài khoản? <span onClick={onSwitch} className={styles.switchLink}>Tạo tài khoản mới</span>
      </div>
      
    </form>
  );
}