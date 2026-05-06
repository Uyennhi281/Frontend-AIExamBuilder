import React, { useState } from 'react';
import styles from './Auth.module.css';
import Login from './Login';
import Register from './Register';

export default function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className={styles.authWrapper}>
      
      {isLogin ? (
        /* =========================================================
           GIAO DIỆN ĐĂNG NHẬP (CÓ CỘT GIỚI THIỆU BÊN TRÁI)
        ========================================================= */
        <div className={styles.container}>
          
          {/* CỘT TRÁI: INFO SECTION */}
          <div className={styles.infoSection}>
            <div className={styles.bgCircle}></div>
            <div className={styles.infoContent}>
              <span className={styles.badge}>Công cụ hỗ trợ</span>
              <h2 className={styles.infoTitle}>
                TẠO ĐỀ <span className={styles.highlightText}>KIỂM TRA</span>
              </h2>
              <p className={styles.infoDesc}>
                AI tạo đề kiểm tra thuộc ETECHS giúp giáo viên nhanh chóng tạo
                đề thi chất lượng, đa dạng và phù hợp với từng cấp độ học sinh,
                tiết kiệm thời gian và nâng cao hiệu quả giảng dạy.
              </p>
            </div>
          </div>

          {/* CỘT PHẢI: FORM ĐĂNG NHẬP */}
          <div className={styles.authCard}>
            <Login onLoginSuccess={onLoginSuccess} onSwitch={() => setIsLogin(false)} />
          </div>

        </div>
      ) : (
        /* =========================================================
           GIAO DIỆN ĐĂNG KÝ (THẺ RỘNG NẰM CHÍNH GIỮA MÀN HÌNH)
        ========================================================= */
        <div className={styles.authCardWide}>
          <Register onRegisterSuccess={onLoginSuccess} onSwitch={() => setIsLogin(true)} />
        </div>
      )}

    </div>
  );
}