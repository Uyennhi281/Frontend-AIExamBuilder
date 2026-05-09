import React from 'react';
import styles from './AIExamDashboard.module.css';

const AiButton = ({ text, onClick }) => (
  <div 
    onClick={onClick} 
    style={{ 
      display: 'flex', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer', 
      boxShadow: '0 2px 6px rgba(0,0,0,0.05)', border: '1px solid #ccfbf1', transition: 'transform 0.2s' 
    }} 
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'} 
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
  >
    <div style={{ backgroundColor: '#164e42', color: '#ffea00', padding: '1rem 1.5rem', fontWeight: '900', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      AI
    </div>
    <div style={{ backgroundColor: '#ccfbf1', color: '#164e42', padding: '1rem 1.5rem', flex: 1, fontWeight: '700', fontSize: '1rem', display: 'flex', alignItems: 'center' }}>
      {text}
    </div>
  </div>
);

export default function Home({ onNavigate }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', paddingTop: '3rem' }}>
      <span style={{ backgroundColor: '#164e42', color: '#ffea00', padding: '0.5rem 1.5rem', borderRadius: '8px', fontWeight: '800', fontSize: '1rem', marginBottom: '1.5rem', boxShadow: '0 4px 10px rgba(22, 78, 66, 0.2)' }}>
        Công cụ hỗ trợ
      </span>
      <h1 style={{ fontSize: '2.8rem', fontWeight: '900', color: '#0f172a', marginBottom: '1.2rem', marginTop: 0 }}>
        TẠO ĐỀ <span style={{ color: '#164e42' }}>KIỂM TRA</span>
      </h1>
      <p style={{ textAlign: 'center', maxWidth: '650px', color: '#000', lineHeight: '1.6', fontSize: '1.05rem', marginBottom: '3rem', fontWeight: '500' }}>
        AI tạo đề kiểm tra thuộc ETECHS giúp giáo viên nhanh chóng tạo đề thi chất lượng, đa dạng và phù hợp với từng cấp độ học sinh...
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '500px' }}>
        <AiButton text="TẠO ĐỀ KIỂM TRA TỰ ĐỘNG" onClick={() => onNavigate('quick_exam')} />
        <AiButton text="TẠO ĐỀ CƯƠNG ÔN THI TỰ ĐỘNG" onClick={() => onNavigate('outline')} />
        <AiButton text="TẠO MA TRẬN ĐỀ TỰ ĐỘNG" onClick={() => onNavigate('matrix')} />
      </div>
    </div>
  );
}