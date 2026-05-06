import React, { useState } from 'react';
import styles from './AIExamDashboard.module.css';
import { Folder, PenTool, ClipboardList } from 'lucide-react';
import DocumentManager from './DocumentManager';
import ExamForm from './ExamForm';
import ExamManagement from './ExamManagement';

export default function AIExamDashboard() {
  const [activeTab, setActiveTab] = useState('documents');
  const [documents, setDocuments] = useState([
    { id: 1, name: 'Tai_lieu_Lich_su_Edo.pdf', tags: ['Lịch sử'], folderId: 'root' },
    { id: 2, name: 'Cau_truc_ngu_phap_N3.docx', tags: ['Ngôn ngữ'], folderId: 'root' }
  ]);
  const [exams, setExams] = useState([]);

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Quản lý Đề thi AI</h1>
        <p className={styles.subtitle}>Thiết kế và lưu trữ ngân hàng câu hỏi thông minh</p>
      </div>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'documents' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('documents')}
        >
          <Folder size={18} strokeWidth={1.5} />
          <span>Kho tài liệu</span>
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'exam' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('exam')}
        >
          <PenTool size={18} strokeWidth={1.5} />
          <span>Tạo đề thi</span>
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'management' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('management')}
        >
          <ClipboardList size={18} strokeWidth={1.5} />
          <span>Kho đề thi</span>
        </button>
      </div>

      <div className={styles.contentArea}>
        {activeTab === 'documents' && (
          <DocumentManager documents={documents} setDocuments={setDocuments} />
        )}
        {activeTab === 'exam' && <ExamForm documents={documents} />}
        {activeTab === 'management' && <ExamManagement exams={exams} />}
      </div>
    </div>
  );
}