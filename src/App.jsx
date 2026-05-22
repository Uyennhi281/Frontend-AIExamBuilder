import React, { useState } from 'react';
import Auth from './components/Auth/Auth';
import MainLayout from './layouts/MainLayout';
import Home from './components/AIExamDashboard/Home';
import ExamForm from './components/AIExamDashboard/ExamForm';
import DocumentManager from './components/AIExamDashboard/DocumentManager';
import AdminDashboard from './components/AIExamDashboard/AdminDashboard';
import ExamManagement from './components/AIExamDashboard/ExamManagement'; 

import Guide from './components/AIExamDashboard/Guide';

import CustomModal from './components/Common/CustomModal';


function App() {
  // STATE QUẢN LÝ USER VÀ MENU //
  const [currentUser, setCurrentUser] = useState(null);
  const [currentMenu, setCurrentMenu] = useState('home');

  // STATE QUẢN LÝ MODAL CHUNG //
  const [modal, setModal] = useState({
    isOpen: false,
    type: 'alert',
    title: '',
    message: '',
    inputValue: '',
    onConfirm: () => {},
  });

  const openModal = (config) => {
    setModal({
      isOpen: true,
      type: config.type || 'alert',
      title: config.title || 'Etechs xin thông báo!',
      message: config.message || '',
      inputValue: config.inputValue || '',
      onConfirm: config.onConfirm || (() => {}),
    });
  };

  const closeModal = () => setModal({ ...modal, isOpen: false });


  // STATE QUẢN LÝ DỮ LIỆU //
  const [folders, setFolders] = useState([{ id: 'root', name: 'Thư mục gốc' }]);
  const [documents, setDocuments] = useState([]);
  const [exams, setExams] = useState([]);

  // LOGIC ĐĂNG NHẬP/ĐĂNG XUẤT //
  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setCurrentMenu('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentMenu('home');
  };

  // AUTH - ADMIN //
  if (!currentUser) {
    return <Auth onLoginSuccess={handleLogin} />;
  }

  if (currentUser.role === 'admin') {
    return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
  }


  // GIAO DIỆN CHÍNH CHO USER //
  return (
    <>
      <MainLayout 
        user={currentUser} 
        onLogout={handleLogout} 
        currentMenu={currentMenu} 
        setCurrentMenu={setCurrentMenu}
      >
        
        {currentMenu === 'home' && <Home onNavigate={setCurrentMenu} />}
        
        {/* TRUYỀN openModal XUỐNG CHO CÁC MỤC */}
        {currentMenu === 'quick_exam' && <ExamManagement exams={exams} openModal={openModal} />}
        
        {currentMenu === 'bank' && (
          <DocumentManager 
            folders={folders} setFolders={setFolders} 
            documents={documents} setDocuments={setDocuments} 
            openModal={openModal}
          />
        )}
        
        {currentMenu === 'outline' && <ExamForm exams={exams} openModal={openModal} />}

        {['matrix', 'curriculum'].includes(currentMenu) && (
          <div style={{ textAlign: 'center', padding: '5rem', color: '#64748b' }}>
            <h2>Tính năng này đang được ETECHS phát triển</h2>
          </div>
        )}

        {currentMenu === 'guide' && <Guide />}
      </MainLayout>

      {/* MODAL */}
      <CustomModal 
        isOpen={modal.isOpen}
        type={modal.type}
        title={modal.title}
        message={modal.message}
        inputValue={modal.inputValue}
        onInputChange={(val) => setModal({ ...modal, inputValue: val })}
        onConfirm={() => { modal.onConfirm(); closeModal(); }}
        onCancel={closeModal}
      />
    </>
  );
}

export default App;