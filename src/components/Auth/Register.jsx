import React, { useState } from 'react';
import styles from './Auth.module.css';
import { Mail, Lock, Phone } from 'lucide-react';

export default function Register({ onRegisterSuccess, onSwitch }) {
  const [formData, setFormData] = useState({
    lastName: '', firstName: '', email: '', phone: '', password: '', confirm: '', gender: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegisterSuccess({ name: `${formData.lastName} ${formData.firstName}`, role: 'user', email: formData.email });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      
      {/* KHUNG LƯỚI 2 CỘT */}
      <div className={styles.registerGrid}>
        
        {/* === CỘT TRÁI === */}
        <div className={styles.leftCol}>
          {/* LOGO GÓC TRÁI DÀNH CHO ĐĂNG KÝ */}
          <div className={styles.logoContainerLeft}>
            <img src="/etechs-logo.png" alt="ETECHS" className={styles.logoImage} />
            <h1 className={styles.logoText}>ETECHS</h1>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Địa chỉ Email</label>
            <div className={styles.inputWrapper}>
              <Mail size={18} className={styles.inputIcon} />
              <input type="email" name="email" placeholder="Abcd@gmail.com" onChange={handleChange} required className={styles.input} />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Mật khẩu</label>
            <div className={styles.inputWrapper}>
              <Lock size={18} className={styles.inputIcon} />
              <input type="password" name="password" placeholder="•••••••••••••" onChange={handleChange} required className={styles.input} />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Xác nhận mật khẩu</label>
            <div className={styles.inputWrapper}>
              <Lock size={18} className={styles.inputIcon} />
              <input type="password" name="confirm" placeholder="•••••••••••••" onChange={handleChange} required className={styles.input} />
            </div>
          </div>
        </div>

        {/* === VẠCH PHÂN CÁCH === */}
        <div className={styles.verticalDivider}></div>

        {/* === CỘT PHẢI === */}
        <div className={styles.rightCol}>
          
          <div className={styles.splitRow}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Họ và tên đệm</label>
              <input type="text" name="lastName" placeholder="NGUYỄN VĂN" onChange={handleChange} required className={styles.inputNoIcon} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Tên</label>
              <input type="text" name="firstName" placeholder="A" onChange={handleChange} required className={styles.inputNoIcon} />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Số điện thoại</label>
            <div className={styles.inputWrapper}>
              <Phone size={18} className={styles.inputIcon} />
              <input type="tel" name="phone" placeholder="09xx xxx xxx" onChange={handleChange} required className={styles.input} />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Giới tính</label>
            <select name="gender" onChange={handleChange} required className={styles.customSelect}>
              <option value="">Chọn giới tính</option>
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
            </select>
          </div>

          <label className={styles.termsGroup}>
            <input type="checkbox" required className={styles.checkbox} />
            <span className={styles.termsText}>Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật</span>
          </label>
          
        </div>
      </div>

      {/* FOOTER ĐĂNG KÝ (NẰM Ở GIỮA, BÊN DƯỚI) */}
      <div className={styles.registerFooter}>
        <button type="submit" className={styles.btnSubmit} style={{ maxWidth: '400px' }}>ĐĂNG KÝ</button>
        <div className={styles.switchText}>
          Đã có tài khoản? <span onClick={onSwitch} className={styles.switchLink}>Đăng nhập ngay</span>
        </div>
      </div>

    </form>
  );
}