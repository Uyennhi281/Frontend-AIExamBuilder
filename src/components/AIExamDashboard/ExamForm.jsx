import React, { useState } from 'react';
import styles from './AIExamDashboard.module.css';
import { Sparkles, Settings2, ArrowLeft } from 'lucide-react';
import ExamPaper from './ExamPaper'; // Nhớ import ExamPaper cậu nhé!

export default function ExamForm({ documents }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [examData, setExamData] = useState(null);

  // Hàm giả lập AI xử lý
  const handleGenerateExam = () => {
    setIsGenerating(true);
    
    // Giả lập thời gian AI "suy nghĩ" khoảng 2 giây
    setTimeout(() => {
      setIsGenerating(false);
      setExamData({
        title: "Đề kiểm tra AI Tổng hợp",
        subject: "Nhiều chủ đề",
        difficulty: "Cơ bản",
        duration: 45,
        questions: [
          {
            id: 'q1',
            type: 'multiple-choice',
            content: 'Theo tài liệu đã cung cấp, điểm nổi bật nhất của kiến trúc này là gì?',
            options: [
              { key: 'A', text: 'Tối ưu hóa hiệu suất' },
              { key: 'B', text: 'Thiết kế nguyên khối (Monolithic)' },
              { key: 'C', text: 'Phụ thuộc nhiều vào cơ sở dữ liệu' },
              { key: 'D', text: 'Khó bảo trì' }
            ]
          },
          {
            id: 'q2',
            type: 'essay',
            content: 'Hãy phân tích chi tiết các số liệu được đề cập trong tài liệu báo cáo quý 3.',
          }
        ]
      });
    }, 2000);
  };

  // NẾU ĐÃ CÓ DATA -> HIỂN THỊ BẢN XEM TRƯỚC (EXAM PAPER)
  if (examData) {
    return (
      <div className={styles.innerContent}>
        <button 
          onClick={() => setExamData(null)} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', background: 'transparent', border: 'none', color: '#0f172a', fontWeight: '600', cursor: 'pointer' }}
        >
          <ArrowLeft size={18} /> Quay lại cấu hình
        </button>
        <ExamPaper examData={examData} />
      </div>
    );
  }


  return (
    <div className={styles.innerContent}>
      <div className={styles.formHeader}>
        <Settings2 size={20} strokeWidth={1.5} color="#0f172a" />
        <h3 style={{ margin: 0, color: '#0f172a' }}>Cấu hình đề thi AI</h3>
      </div>
      
      <div className={styles.formLayout}>
        <div className={styles.inputField}>
          <label>Nguồn tài liệu tham khảo</label>
          <select className={styles.customSelect}>
            <option>Chọn tất cả</option>
            {documents && documents.map(d => <option key={d.id}>{d.name}</option>)}
          </select>
        </div>

        <div className={styles.rowGrid}>
          <div className={styles.inputField}>
            <label>Độ khó</label>
            <select className={styles.customSelect}>
              <option>Cơ bản</option>
              <option>Trung bình</option>
              <option>Nâng cao</option>
            </select>
          </div>
          <div className={styles.inputField}>
            <label>Số lượng câu</label>
            <input type="number" className={styles.customInput} defaultValue={10} min={1} max={50} />
          </div>
        </div>

        <div className={styles.inputField}>
          <label>Yêu cầu đặc biệt cho AI</label>
          <textarea className={styles.customTextarea} placeholder="VD: Tập trung vào phần phân tích nhân vật..."></textarea>
        </div>

        {/* Gọi hàm khi click */}
        <button 
          className={styles.btnLargePrimary} 
          onClick={handleGenerateExam}
          disabled={isGenerating}
          style={{ opacity: isGenerating ? 0.7 : 1, cursor: isGenerating ? 'not-allowed' : 'pointer' }}
        >
          <Sparkles size={18} strokeWidth={1.5} />
          {isGenerating ? 'AI đang khởi tạo đề thi...' : 'Bắt đầu tạo đề ngay'}
        </button>
      </div>
    </div>
  );
}