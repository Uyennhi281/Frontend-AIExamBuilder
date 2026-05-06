import React, { useState } from 'react';
import styles from './AdminDashboard.module.css';
import { UserPlus, Users, Search, Info, UserCog, Key, Trash2 } from 'lucide-react';

export default function AdminDashboard({ user, onLogout }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', role: 'user' });

 const [users, setUsers] = useState([
    { id: 1, name: 'Đặng Huy Phúc', email: 'phuc_admin@etechs.com', role: 'admin' },
    { id: 2, name: 'Lê Hoàng Nam', email: 'nam_user@etechs.com', role: 'user' },
    { id: 3, name: 'Vũ Ngọc Mai', email: 'mai_admin@etechs.com', role: 'admin' },
    { id: 4, name: 'Phạm Tuấn Kiệt', email: 'kiet_user@etechs.com', role: 'user' },
    { id: 5, name: 'Bùi Thị Thu Hà', email: 'ha_user@etechs.com', role: 'user' },
    { id: 6, name: 'Nguyễn Mai Phương', email: 'phuong_user@etechs.com', role: 'user' },
    { id: 7, name: 'Trương Thế Vinh', email: 'vinh_admin@etechs.com', role: 'admin' },
    { id: 8, name: 'Ngô Hải Yến', email: 'yen_user@etechs.com', role: 'user' },
  ]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    const newUser = { id: Date.now(), ...formData };
    setUsers([newUser, ...users]);
    setFormData({ name: '', email: '', role: 'user' }); // Reset form
  };

  // Lọc danh sách theo tìm kiếm
  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.adminWrapper}>
      
      {/* NAVBAR */}
      <header className={styles.navbar}>
        <div className={styles.brand}>
          {/* Logo ETECHS (Dùng ảnh ETECHS ở thư mục public) */}
          <img src="/etechs-logo.png" alt="ETECHS" className={styles.logoImg} />
          <span className={styles.brandName}>ETECHS</span>
        </div>
        <button className={styles.btnLogout} onClick={onLogout}>ĐĂNG XUẤT</button>
      </header>

      {/* MAIN CONTENT */}
      <main className={styles.mainContainer}>
        
        {/* CỘT TRÁI: THÊM TÀI KHOẢN */}
        <div className={styles.leftPanel}>
          <div className={styles.panelHeaderGreen}>
            <UserPlus size={20} />
            <h3>THÊM TÀI KHOẢN MỚI</h3>
          </div>
          
          <form className={styles.formBody} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label>Họ và tên</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Nguyễn Văn A" required />
            </div>

            <div className={styles.formGroup}>
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="example@etechs.com" required />
            </div>

            <div className={styles.formGroup}>
              <label>Vai trò</label>
              <div className={styles.radioGroup}>
                <label className={styles.radioLabel}>
                  <input type="radio" name="role" value="user" checked={formData.role === 'user'} onChange={handleChange} />
                  Người dùng
                </label>
                <label className={styles.radioLabel}>
                  <input type="radio" name="role" value="admin" checked={formData.role === 'admin'} onChange={handleChange} />
                  Quản trị viên
                </label>
              </div>
            </div>

            <div className={styles.infoBox}>
              <Info size={16} className={styles.infoIcon} />
              <span>Mật khẩu mặc định: <strong>123456</strong></span>
            </div>

            <button type="submit" className={styles.btnSubmit}>TẠO TÀI KHOẢN</button>
          </form>
        </div>

        {/* CỘT PHẢI: DANH SÁCH NGƯỜI DÙNG */}
        <div className={styles.rightPanel}>
          <div className={styles.panelHeaderWhite}>
            <div className={styles.panelTitle}>
              <Users size={20} className={styles.titleIcon} />
              <h3>DANH SÁCH NGƯỜI DÙNG</h3>
            </div>
            
            <div className={styles.searchBox}>
              <Search size={16} className={styles.searchIcon} />
              <input type="text" placeholder="Tìm kiếm theo tên hoặc email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>

          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>HỌ TÊN</th>
                  <th>EMAIL</th>
                  <th style={{ textAlign: 'center' }}>VAI TRÒ</th>
                  <th style={{ textAlign: 'center' }}>THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(u => (
                  <tr key={u.id}>
                    <td className={styles.fwBold}>{u.name}</td>
                    <td>{u.email}</td>
                    <td style={{ textAlign: 'center' }}>
                      <span className={u.role === 'admin' ? styles.badgeAdmin : styles.badgeUser}>
                        {u.role === 'admin' ? 'Quản trị viên' : 'Người dùng'}
                      </span>
                    </td>
                    <td>
                      <div className={styles.actionGroup}>
                        <button className={styles.btnActionBlue} title="Phân quyền"><UserCog size={16}/></button>
                        <button className={styles.btnActionYellow} title="Đặt lại mật khẩu"><Key size={16}/></button>
                        <button className={styles.btnActionRed} title="Xóa tài khoản"><Trash2 size={16}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}