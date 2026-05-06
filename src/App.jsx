import React, { useState } from 'react';
import Auth from './components/Auth/Auth';
import Profile from './components/Profile/Profile';
import DocumentManager from './components/AIExamDashboard/DocumentManager';
import ExamForm from './components/AIExamDashboard/ExamForm';
import ExamManagement from './components/AIExamDashboard/ExamManagement';
import AdminDashboard from './components/AIExamDashboard/AdminDashboard';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentMenu, setCurrentMenu] = useState('home');

  const [folders, setFolders] = useState([{ id: 'root', name: 'Thư mục gốc' }]);
  const [documents, setDocuments] = useState([]);
  const [exams, setExams] = useState([]);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setCurrentMenu('home'); 
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentMenu('home');
  };

  if (!currentUser) {
    return <Auth onLoginSuccess={handleLogin} />;
  }

  if (currentUser.role === 'admin') {
    return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
  }

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f7f9' }}>
        
        {/* CỘT TRÁI: Sidebar */}
        <div style={{ width: '260px', flexShrink: 0, backgroundColor: '#ffffff', borderRight: '1px solid #e2e8f0' }}>
          <Profile 
            user={currentUser} 
            onLogout={handleLogout} 
            activeMenu={currentMenu}
            onNavigate={setCurrentMenu}
          />
        </div>
        
        {/* CỘT PHẢI: Nội dung chính */}
        <div style={{ flex: 1, padding: '2rem' }}>
          
          {currentMenu === 'home' && (
            <div style={{ 
              backgroundColor: '#ffffff', 
              padding: '2.5rem', 
              borderRadius: '16px', 
              boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
              border: '1px solid #f1f5f9'
            }}>
              <h1 style={{ color: '#0f172a', fontSize: '1.75rem', marginTop: 0, marginBottom: '0.5rem' }}>
                Chào mừng đến AI Exam Workspace
              </h1>
              <p style={{ color: '#64748b', fontSize: '1rem', marginBottom: '1.5rem' }}>
                Xin chào, {currentUser.name}
              </p>
              <p style={{ color: '#475569', fontSize: '0.95rem' }}>
                Bắt đầu bằng cách chọn một mục ở sidebar, ví dụ <strong>Kho dữ liệu</strong> để quản lý tài liệu của bạn.
              </p>
            </div>
          )}

          {currentMenu === 'documents' && <DocumentManager folders={folders} setFolders={setFolders} documents={documents} setDocuments={setDocuments} />}
          {currentMenu === 'create_exam' && <ExamForm documents={documents} />}
          {currentMenu === 'exam' && <ExamManagement exams={exams} />}

        </div>
      </div>
    </div>
  );
}

export default App;