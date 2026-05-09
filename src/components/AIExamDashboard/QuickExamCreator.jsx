import React, { useState } from 'react';
import styles from './Management.module.css';
import { ChevronLeft, HelpCircle, CloudUpload } from 'lucide-react';

export default function QuickExamCreator({ onBack }) {
  const [step, setStep] = useState(1);
  const [promptText, setPromptText] = useState('');
  
  const [files, setFiles] = useState([
    { id: 1, name: 'SachGiaoKhoa11.pdf' },
    { id: 2, name: 'GiaoTrinhCoSoDuLieu.docx' },
    { id: 3, name: 'PhanPhoiChuongTrinh11.xlsx' }
  ]);

  const removeFile = (id) => setFiles(files.filter(f => f.id !== id));

  const handleExecute = () => setStep(2);

  return (
    <div className={styles.creatorWrapper}>
      {/* Nút Trở về */}
      <button className={styles.btnBackText} onClick={onBack}>
        <ChevronLeft size={18} strokeWidth={3} /> Trở về
      </button>

      {/* Thanh Tiến Trình (Stepper) */}
      <div className={styles.stepper}>
        <div className={`${styles.step} ${step === 1 ? styles.stepActive : styles.stepInactive}`}>
          KHỞI TẠO
        </div>
        <div className={`${styles.step} ${step === 2 ? styles.stepActive : styles.stepInactive}`}>
          XEM ĐỀ THI
        </div>
        <div className={`${styles.step} ${step === 3 ? styles.stepActive : styles.stepInactive}`}>
          XUẤT / LƯU
        </div>
      </div>

      {/* KHỞI TẠO  */}
      {step === 1 && (
        <div className={styles.stepContent}>
          
          {/* Nhập lệnh */}
          <div className={styles.sectionHeader}>
            <label className={styles.sectionTitle}>Nhập lệnh</label>
            <div className={styles.hintBtn}>
              <HelpCircle size={14} color="#ffffff" fill="#164e42" /> Gợi ý
            </div>
          </div>
          <textarea 
            className={styles.promptArea} 
            placeholder="Nhập lệnh của bạn ở đây!"
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
          />

          {/* Thêm tệp nội dung */}
          <label className={styles.sectionTitle} style={{ marginTop: '1rem', display: 'block' }}>
            Thêm tệp nội dung
          </label>
          <div className={styles.uploadBox}>
            <CloudUpload size={28} color="#164e42" strokeWidth={2.5} />
            <span>Nhấn hoặc kéo thả file vào đây</span>
          </div>

          {/* Danh sách file */}
          <label className={styles.sectionTitle} style={{ marginTop: '1.25rem', display: 'block' }}>
            File đã upload (Tối đa 5 file)
          </label>
          <div className={styles.fileList}>
            {files.map((file, index) => (
              <div key={file.id} className={styles.fileItemRow}>
                <span className={styles.fileIndex}>{index + 1}</span>
                <span className={styles.fileNameText}>{file.name}</span>
                <button className={styles.btnRemoveFile} onClick={() => removeFile(file.id)}>
                  X
                </button>
              </div>
            ))}
          </div>

          {/* Nút Thực thi */}
          <div className={styles.executeRow}>
            <button className={styles.btnExecute} onClick={handleExecute}>
              THỰC THI
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>AI đang xử lý...</p>
          <button onClick={() => setStep(1)} className={styles.btnExecute}>Quay lại</button>
        </div>
      )}
    </div>
  );
}