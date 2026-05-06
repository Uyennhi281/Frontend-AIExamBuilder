import React from 'react';
import styles from './Management.module.css';

export default function ExamManagement({ exams }) {
  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <h2>📝 Quản lý Kho đề thi</h2>
        <button className={styles.btnCreate}>
          + Tạo đề mới
        </button>
      </div>
      
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Tên đề thi</th>
              <th>Môn học</th>
              <th>Ngày tạo</th>
              <th>Lượt Xuất/In</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {exams.map(e => (
              <tr key={e.id}>
                <td className={styles.examTitle}>{e.title}</td>
                <td>
                  <span className={styles.subjectTag}>{e.subject}</span>
                </td>
                <td>{e.date || 'Vừa xong'}</td>
                <td>
                  <strong>{e.downloads || 0}</strong> lượt
                </td>
                <td>
                  <div className={styles.actionGroup}>
                    <button className={styles.btnAction} title="Xem trước & In">👁️ Xuất bản</button>
                    <button className={styles.btnAction} title="Chỉnh sửa">✏️ Sửa</button>
                    <button className={`${styles.btnAction} ${styles.btnDelete}`} title="Xóa đề">🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
            
            {/* Hiển thị khi chưa có data */}
            {exams.length === 0 && (
              <tr>
                <td colSpan="5" className={styles.emptyState}>
                  Chưa có đề thi nào. Hãy nhờ AI tạo ngay một đề mới nhé! ✨
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}