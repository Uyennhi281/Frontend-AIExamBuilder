import React, { useRef, useState } from 'react';
import styles from './AIExamDashboard.module.css';
import { FolderPlus, FileUp, FileText, Trash2, ChevronRight, Folder, CornerUpLeft } from 'lucide-react';

export default function DocumentManager({ folders, setFolders, documents, setDocuments }) {
  // Trạng thái lưu trữ thư mục đang được mở (Mặc định là thư mục gốc 'root')
  const [currentFolderId, setCurrentFolderId] = useState('root');
  const fileInputRef = useRef(null);

  // Lấy thông tin thư mục hiện tại để hiển thị đường dẫn
  const currentFolder = folders?.find(f => f.id === currentFolderId) || { id: 'root', name: 'Root' };
  
  // Chỉ lọc và hiển thị những tài liệu thuộc thư mục đang mở
  const currentDocuments = documents?.filter(doc => doc.folderId === currentFolderId) || [];
  
  // Lọc các thư mục con thuộc thư mục đang mở
  const childFolders = folders?.filter(f => f.parentId === currentFolderId || (currentFolderId === 'root' && f.id !== 'root' && !f.parentId)) || [];

  // --- 1. HÀM TẢI FILE LÊN ---
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newDocs = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      tags: ['Mới tải lên'],
      folderId: currentFolderId // Gắn ID của thư mục hiện tại vào file
    }));

    setDocuments(prev => [...prev, ...newDocs]);
    
    // Xóa bộ nhớ đệm của thẻ input để có thể tải lại cùng 1 file nếu cần
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // --- 2. HÀM TẠO THƯ MỤC MỚI ---
  const handleCreateFolder = () => {
    const folderName = prompt("Nhập tên thư mục mới:");
    if (folderName && folderName.trim() !== "") {
      const newFolder = {
        id: 'folder_' + Math.random().toString(36).substr(2, 9),
        name: folderName,
        parentId: currentFolderId // Gắn vào thư mục cha đang mở
      };
      setFolders(prev => [...prev, newFolder]);
    }
  };

  // --- 3. HÀM XÓA FILE ---
  const handleDeleteFile = (docId) => {
    if (window.confirm("Cậu có chắc chắn muốn xóa tài liệu này không?")) {
      setDocuments(prev => prev.filter(doc => doc.id !== docId));
    }
  };

  return (
    <div className={styles.innerContent}>
      
      {/* KHU VỰC ĐIỀU HƯỚNG VÀ HÀNH ĐỘNG */}
      <div className={styles.actionHeader}>
        <div className={styles.breadcrumb}>
          {/* Nút Quay lại (Chỉ hiện khi không ở Root) */}
          {currentFolderId !== 'root' && (
            <button 
              onClick={() => setCurrentFolderId('root')}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#64748b', marginRight: '0.5rem', padding: 0 }}
              title="Quay lại thư mục gốc"
            >
              <CornerUpLeft size={16} strokeWidth={1.5} />
            </button>
          )}
          <span style={{ cursor: 'pointer' }} onClick={() => setCurrentFolderId('root')}>Root</span>
          
          {currentFolderId !== 'root' && (
            <>
              <ChevronRight size={14} />
              <span className={styles.activePath} style={{ color: '#0f172a', fontWeight: '600' }}>
                {currentFolder.name}
              </span>
            </>
          )}
        </div>
        
        <div className={styles.btnGroup}>
          <button className={styles.btnIconText} onClick={handleCreateFolder}>
            <FolderPlus size={16} strokeWidth={1.5} />
            Thư mục mới
          </button>
          
          {/* Input file ẩn, kích hoạt qua label */}
          <input 
            type="file" 
            multiple 
            onChange={handleFileUpload} 
            ref={fileInputRef}
            id="file-upload" 
            style={{ display: 'none' }} 
          />
          <label htmlFor="file-upload" className={styles.btnPrimary} style={{ margin: 0, cursor: 'pointer' }}>
            <FileUp size={16} strokeWidth={1.5} />
            Tải lên
          </label>
        </div>
      </div>

      {/* KHU VỰC HIỂN THỊ LƯỚI THƯ MỤC & TÀI LIỆU */}
      <div className={styles.docGrid}>
        
        {/* 1. Render Thư mục */}
        {childFolders.map(folder => (
          <div 
            key={folder.id} 
            className={styles.docCard} 
            onClick={() => setCurrentFolderId(folder.id)}
            style={{ cursor: 'pointer', backgroundColor: '#f8fafc' }}
          >
            <div className={styles.docMainInfo}>
              <Folder size={24} strokeWidth={1.2} color="#0f172a" />
              <div className={styles.textInfo}>
                <p className={styles.fileName} style={{ color: '#0f172a' }}>{folder.name}</p>
              </div>
            </div>
          </div>
        ))}

        {/* 2. Render Tài liệu */}
        {currentDocuments.map(doc => (
          <div key={doc.id} className={styles.docCard}>
            <div className={styles.docMainInfo}>
              <FileText size={24} strokeWidth={1.2} className={styles.fileIcon} />
              <div className={styles.textInfo}>
                <p className={styles.fileName}>{doc.name}</p>
                <div className={styles.tagRow}>
                  {doc.tags.map(tag => <span key={tag} className={styles.tagBadge}>{tag}</span>)}
                </div>
              </div>
            </div>
            <button className={styles.btnDelete} onClick={() => handleDeleteFile(doc.id)}>
              <Trash2 size={16} strokeWidth={1.5} />
            </button>
          </div>
        ))}
        
        {/* 3. Render trạng thái trống */}
        {childFolders.length === 0 && currentDocuments.length === 0 && (
          <div style={{ padding: '3rem 2rem', textAlign: 'center', color: '#64748b', width: '100%', fontSize: '0.9rem' }}>
            Thư mục này đang trống. Cậu hãy tạo thư mục mới hoặc tải file lên nhé!
          </div>
        )}
      </div>
    </div>
  );
}