import React, { useState } from 'react';
import styles from './ExamPaper.module.css';
import { Eye, Printer, Download } from 'lucide-react';

export default function ExamPaper({ examData }) {
  const [exportFormat, setExportFormat] = useState('pdf');

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert(`Đang khởi tạo quá trình đóng gói đề thi định dạng ${exportFormat.toUpperCase()}...`);
  };

  return (
    <div className={styles.paperWrapper}>
      
      {/* THANH CÔNG CỤ XUẤT BẢN ĐỀ THI TRẮNG ĐEN */}
      <div className={styles.exportToolbar}>
        <div className={styles.toolbarInfo}>
          <span className={styles.statusBadge}>
            <Eye size={16} strokeWidth={1.5} />
            Chế độ xem trước
          </span>
        </div>
        <div className={styles.toolbarActions}>
          <button onClick={handlePrint} className={styles.btnSecondary}>
            <Printer size={16} strokeWidth={1.5} />
            In đề thi
          </button>
          
          <div className={styles.downloadGroup}>
            <select 
              value={exportFormat} 
              onChange={(e) => setExportFormat(e.target.value)}
              className={styles.formatSelect}
            >
              <option value="pdf">Định dạng PDF (.pdf)</option>
              <option value="word">Định dạng Word (.docx)</option>
              <option value="txt">Định dạng Văn bản (.txt)</option>
            </select>
            <button onClick={handleDownload} className={styles.btnDownload}>
              <Download size={16} strokeWidth={1.5} />
              Tải đề về
            </button>
          </div>
        </div>
      </div>

      {/* NỘI DUNG ĐỀ THI ĐƯỢC BỌC TRONG ID printable-exam */}
      <div className={styles.printableArea} id="printable-exam">
        
        <div className={styles.paperHeader}>
          <h2 className={styles.paperTitle}>{examData.title}</h2>
          <p className={styles.paperMeta}>
            Môn học: {examData.subject} | Độ khó: {examData.difficulty} | Thời gian: {examData.duration} phút
          </p>
          <div className={styles.studentInfoMock}>
            <span>Họ và tên: .....................................................................</span>
            <span>Lớp: ...........................</span>
          </div>
        </div>

        <div className={styles.questionsContainer}>
          {examData.questions.map((q, index) => (
            <div key={q.id} className={styles.questionBlock}>
              <p className={styles.questionText}>
                <strong>Câu {index + 1}:</strong> {q.content}
              </p>

              {/* RENDER DỰA THEO LOẠI CÂU HỎI */}
              {q.type === 'multiple-choice' && (
                <div className={styles.optionsGrid}>
                  {q.options.map(opt => (
                    <div key={opt.key} className={styles.optionPreview}>
                      <span className={styles.optionKey}>
                        {opt.key}.
                      </span> {opt.text}
                    </div>
                  ))}
                </div>
              )}

              {q.type === 'fill-blank' && (
                <div className={styles.linePlaceholder}>
                  ................................................................................................................................................
                </div>
              )}

              {q.type === 'essay' && (
                <div className={styles.essayPlaceholder}>
                  {[1, 2, 3, 4].map(i => <div key={i} className={styles.lineRow}></div>)}
                </div>
              )}
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
}