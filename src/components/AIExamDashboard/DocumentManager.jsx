import React, { useRef, useState } from 'react';
import styles from './AIExamDashboard.module.css';
import { FolderPlus, FileUp, FileText, Trash2, ChevronRight, Folder, CornerUpLeft } from 'lucide-react';
import CustomModal from '../Common/CustomModal';

export default function DocumentManager({ folders, setFolders, documents, setDocuments }) {

  const [currentFolderId, setCurrentFolderId] = useState('root');
  const fileInputRef = useRef(null);

  const [modalConfig, setModalConfig] = useState({
    isOpen: false, type: '', title: '', message: '', inputValue: '', actionId: null, targetId: null
  });

  const currentFolder = folders?.find(f => f.id === currentFolderId) || { id: 'root', name: 'Root' };
  const currentDocuments = documents?.filter(doc => doc.folderId === currentFolderId) || [];
  const childFolders = folders?.filter(f => f.parentId === currentFolderId || (currentFolderId === 'root' && f.id !== 'root' && !f.parentId)) || [];

  //  HÀM TẢI FILE //
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newDocs = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      tags: ['Mới tải lên'],
      folderId: currentFolderId
    }));

    setDocuments(prev => [...prev, ...newDocs]);
    
    if (fileInputRef.current) fileInputRef.current.value = '';

    setModalConfig({
      isOpen: true, type: 'alert', title: 'Etechs xin thông báo!', message: `Tải lên thành công ${files.length} tệp.`
    });
  };

  // GỌI MODAL CHO PROMPT //
  const openCreateFolderModal = () => {
    setModalConfig({
      isOpen: true, type: 'prompt', title: 'Nhập / Đổi tên mới', inputValue: '', actionId: 'create_folder'
    });
  };

  // GỌI MODAL CHO CONFIRM //
  const openDeleteModal = (docId) => {
    setModalConfig({
      isOpen: true, type: 'confirm', title: 'Etechs xin thông báo!', message: 'Cậu có chắc chắn muốn xóa tài liệu này không?', actionId: 'delete_doc', targetId: docId
    });
  };

  //XỬ LÝ HÀNH ĐỘNG XÁC NHẬN TRONG MODAL //
  const handleModalConfirm = () => {
    if (modalConfig.actionId === 'create_folder') {
      if (modalConfig.inputValue.trim() !== "") {
        const newFolder = {
          id: 'folder_' + Math.random().toString(36).substr(2, 9),
          name: modalConfig.inputValue,
          parentId: currentFolderId 
        };
        setFolders(prev => [...prev, newFolder]);
      }
    } else if (modalConfig.actionId === 'delete_doc') {
      setDocuments(prev => prev.filter(doc => doc.id !== modalConfig.targetId));
    }
    // Đóng modal
    setModalConfig({ ...modalConfig, isOpen: false });
  };

  // HÀM TẠO THƯ MỤC MỚI //
  const handleCreateFolder = () => {
    const folderName = prompt("Nhập tên thư mục mới:");
    if (folderName && folderName.trim() !== "") {
      const newFolder = {
        id: 'folder_' + Math.random().toString(36).substr(2, 9),
        name: folderName,
        parentId: currentFolderId
      };
      setFolders(prev => [...prev, newFolder]);
    }
  };

  // HÀM XÓA FILE //
  const handleDeleteFile = (docId) => {
    if (window.confirm("Có chắc chắn muốn xóa tài liệu này không?")) {
      setDocuments(prev => prev.filter(doc => doc.id !== docId));
    }
  };

  return (
    <div className={styles.innerContent}>
      
      {/* KHU VỰC ĐIỀU HƯỚNG VÀ HÀNH ĐỘNG */}
      <div className={styles.actionHeader}>
        <div className={styles.breadcrumb}>
          {/* Nút Quay lại */}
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

      {/* KHU VỰC HIỂN THỊ LƯỚI THƯ MỤC VÀ TÀI LIỆU */}
      <div className={styles.docGrid}>
        
        {/* Render Thư mục */}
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

        {/* Render Tài liệu */}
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

          {/* Modal chung cho cả Alert, Confirm và Prompt */}
        <CustomModal 
        isOpen={modalConfig.isOpen}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        inputValue={modalConfig.inputValue}
        onInputChange={(val) => setModalConfig({ ...modalConfig, inputValue: val })}
        onConfirm={handleModalConfirm}
        onCancel={() => setModalConfig({ ...modalConfig, isOpen: false })}
      />
        
        {/* Render trạng thái trống */}
        {childFolders.length === 0 && currentDocuments.length === 0 && (
          <div style={{ padding: '3rem 2rem', textAlign: 'center', color: '#64748b', width: '100%', fontSize: '0.9rem' }}>
            Thư mục này đang trống. Hãy tạo thư mục mới hoặc tải file lên.
          </div>
        )}
      </div>
    </div>
  );
}