import React, { useState, useEffect } from 'react';
import styles from './Management.module.css';
import { Plus } from 'lucide-react';
import QuickExamCreator from './QuickExamCreator';

export default function ExamManagement() {
 
  const [view, setView] = useState('list');
  
  const [folders, setFolders] = useState([
    { id: 1, name: '2024-2025 HKI' },
    { id: 2, name: '2024-2025 HKII' },
    { id: 3, name: '2025-2026 HKI' },
    { id: 4, name: '2025-2026 HKII' },
  ]);

  const [exams, setExams] = useState([
    { id: 1, folderId: 1, name: 'Đề kiểm tra cột 10%', date: '25/09/2025' },
    { id: 2, folderId: 1, name: 'Đề kiểm tra cột 30%', date: '30/10/2025' },
    { id: 3, folderId: 1, name: 'Đề kiểm tra cột 50%', date: '04/11/2025' },
    { id: 4, folderId: 1, name: 'Đề thi cuối học kì', date: '02/12/2025' },
  ]);

  const [activeFolderId, setActiveFolderId] = useState(1);
  const [contextMenu, setContextMenu] = useState(null);

  const currentExams = exams.filter(e => e.folderId === activeFolderId);

  // --- XỬ LÝ CHUỘT PHẢI TRIỆT ĐỂ ---
  const handleContextMenu = (e, type, id) => {
    e.preventDefault(); 
    e.stopPropagation(); 
    setContextMenu({
      type,
      id,
      x: e.pageX,
      y: e.pageY
    });
  };

  useEffect(() => {
    const closeMenu = () => setContextMenu(null);
    document.addEventListener('click', closeMenu);
    
    document.addEventListener('contextmenu', closeMenu); 
    
    return () => {
      document.removeEventListener('click', closeMenu);
      document.removeEventListener('contextmenu', closeMenu);
    };
  }, []);

  if (view === 'create') {
    return <QuickExamCreator onBack={() => setView('list')} />;
  }

  return (
    <div className={styles.layoutWrapper}>
      
      {/* TỆP ĐỀ THI */}
      <div className={styles.folderPanel}>
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Tệp đề thi</span>
          <button className={styles.btnAddSmall}>
            <Plus size={14} strokeWidth={3} />
          </button>
        </div>
        

        <div className={styles.folderList}>
          {folders.map(folder => (
            <div 
              key={folder.id}
              onClick={() => setActiveFolderId(folder.id)}
              onContextMenu={(e) => handleContextMenu(e, 'folder', folder.id)}
              className={`${styles.folderItem} ${activeFolderId === folder.id ? styles.folderActive : ''}`}
            >
              {folder.name}
            </div>
          ))}
        </div>
      </div>

      {/* DANH SÁCH ĐỀ THI */}
      <div className={styles.examPanel}>
        
        {/* Nút Tạo đề mới */}
        <button className={styles.btnCreateNew} onClick={() => setView('create')}>
          <div className={styles.iconSquare}>
            <Plus size={18} strokeWidth={3} color="#ffffff" />
          </div>
          <span className={styles.btnCreateText}>Tạo đề mới</span>
        </button>

        {/* Bảng danh sách */}
        <table className={styles.table}>
          <thead>
            <tr>
              <th style={{ width: '80px', textAlign: 'center' }}>STT</th>
              <th>Tên đề</th>
              <th style={{ textAlign: 'right', paddingRight: '2rem' }}>Ngày tạo</th>
            </tr>
          </thead>
          <tbody>
            {currentExams.map((exam, index) => (
              <tr 
                key={exam.id}
                onContextMenu={(e) => handleContextMenu(e, 'exam', exam.id)}
              >
                {/* Số STT màu xanh dương */}
                <td style={{ textAlign: 'center', color: '#3b82f6', fontWeight: '600' }}>{index + 1}</td>
                <td style={{ color: '#334155', fontWeight: '500' }}>{exam.name}</td>
                <td style={{ textAlign: 'right', paddingRight: '2rem', color: '#64748b' }}>{exam.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MENU CHUỘT PHẢI NỔI */}
      {contextMenu && (
        <div 
          className={styles.contextMenu} 
          style={{ top: `${contextMenu.y}px`, left: `${contextMenu.x}px` }}
          onContextMenu={(e) => e.preventDefault()} /* Ngăn luôn menu Google đè lên chính Menu này */
        >
          {contextMenu.type === 'folder' ? (
            <>
              <div className={styles.contextItem}>Đổi tên thư mục</div>
              <div className={styles.divider}></div>
              <div className={`${styles.contextItem} ${styles.textRed}`}>Xóa thư mục</div>
            </>
          ) : (
            <>
              <div className={styles.contextItem}>Tạo bản sao</div>
              <div className={styles.divider}></div>
              <div className={styles.contextItem}>Di chuyển</div>
              <div className={styles.divider}></div>
              <div className={styles.contextItem}>Đổi tên đề</div>
              <div className={styles.divider}></div>
              <div className={`${styles.contextItem} ${styles.textRed}`}>Xóa đề</div>
            </>
          )}
        </div>
      )}

    </div>
  );
}