import React, { useState, useRef } from 'react';
import styles from './QuickExamCreator.module.css';
import {
  ChevronLeft, HelpCircle, CloudUpload, Plus, Trash2,
  FileText, Grid, Eye, Download, Save, Printer, X
} from 'lucide-react';

/* ─── CONSTANTS ─────────────────────────────────────────── */
const TABS = [
  { id: 1, label: '① Kiến thức'   },
  { id: 2, label: '② Ma trận đề'  },
  { id: 3, label: '③ Xem đề thi'  },
  { id: 4, label: '④ Xuất / Lưu'  },
];

const DIFF_LEVELS = ['NB', 'TH', 'VD', 'VDC'];

const QUESTION_TYPES = [
  { key: 'mcq4',  label: 'I. Trắc nghiệm 4 lựa chọn' },
  { key: 'tf',    label: 'II. Trắc nghiệm Đúng / Sai' },
  { key: 'essay', label: 'III. Tự luận'               },
];

const MOCK_EXAM = {
  title: 'ĐỀ KIỂM TRA GIỮA HỌC KÌ I',
  subject: 'Tin học',
  duration: 45,
  sections: [
    {
      type: 'mcq4',
      label: 'Phần I: Trắc nghiệm nhiều lựa chọn',
      questions: [
        { id: 1, text: 'Ngôn ngữ lập trình nào sau đây được sử dụng phổ biến trong phát triển web?', options: ['A. Pascal', 'B. JavaScript', 'C. COBOL', 'D. Fortran'] },
        { id: 2, text: 'Thuật toán sắp xếp nào có độ phức tạp trung bình là O(n log n)?', options: ['A. Bubble Sort', 'B. Selection Sort', 'C. Merge Sort', 'D. Insertion Sort'] },
        { id: 3, text: 'Giao thức nào được sử dụng để truyền tải trang web?', options: ['A. FTP', 'B. SMTP', 'C. HTTP', 'D. POP3'] },
      ]
    },
    {
      type: 'tf',
      label: 'Phần II: Trắc nghiệm Đúng / Sai',
      questions: [
        { id: 4, text: 'Python là ngôn ngữ lập trình bậc cao.' },
        { id: 5, text: 'RAM là bộ nhớ không khả biến (non-volatile memory).' },
      ]
    },
    {
      type: 'essay',
      label: 'Phần III: Tự luận',
      questions: [
        { id: 6, text: 'Trình bày khái niệm cơ sở dữ liệu quan hệ và nêu ít nhất 3 đặc điểm.' },
        { id: 7, text: 'Viết thuật toán tìm kiếm nhị phân và phân tích độ phức tạp thời gian.' },
      ]
    }
  ]
};

/* ─── HELPERS ───── */
function initCells() {
  const cells = {};
  QUESTION_TYPES.forEach(qt =>
    DIFF_LEVELS.forEach(dl => { cells[`${qt.key}_${dl}`] = 0; })
  );
  return cells;
}

/* ─── MAIN ────── */
export default function QuickExamCreator({ onBack, openModal }) {
  const [activeTab, setActiveTab] = useState(1);

  /* Tab 1 state */
  const [promptText, setPromptText]   = useState('');
  const [files, setFiles]             = useState([
    { id: 1, name: 'SachGiaoKhoa11.pdf' },
    { id: 2, name: 'GiaoTrinhCoSoDuLieu.docx' },
    { id: 3, name: 'PhanPhoiChuongTrinh11.xlsx' },
  ]);
  const [isDragging, setIsDragging]   = useState(false);
  const fileInputRef                  = useRef(null);

  /* Tab 2 state */
  const [topics, setTopics] = useState([
    { id: 1, name: 'Cơ sở dữ liệu', units: [{ id: 1, name: 'ĐVKT', cells: initCells() }] },
  ]);
  const [extraNote, setExtraNote] = useState('');

  /* Tab 4 state */
  const [examName,    setExamName]    = useState('');
  const [examFolder,  setExamFolder]  = useState('2024-2025 HKI');
  const [exportFmt,   setExportFmt]   = useState('pdf');

  /* ── FILE HELPERS ── */
  const removeFile = (id) => setFiles(p => p.filter(f => f.id !== id));
  const addFiles = (raw) => {
    if (files.length >= 5) return;
    const added = raw.slice(0, 5 - files.length).map((f, i) => ({ id: Date.now() + i, name: f.name }));
    setFiles(p => [...p, ...added]);
  };

  /* ── MATRIX HELPERS ── */
  const addTopic = () =>
    setTopics(p => [...p, { id: Date.now(), name: 'Chủ đề mới', units: [{ id: Date.now() + 1, name: 'ĐVKT', cells: initCells() }] }]);

  const removeTopic = (tid) => setTopics(p => p.filter(t => t.id !== tid));

  const addUnit = (tid) =>
    setTopics(p => p.map(t => t.id === tid
      ? { ...t, units: [...t.units, { id: Date.now(), name: 'ĐVKT mới', cells: initCells() }] }
      : t));

 const removeUnit = (tid, uid) =>
    setTopics(p => p.map(t => t.id === tid
      ? { ...t, units: t.units.filter(u => u.id !== uid) }
      : t));

  const updateCell = (tid, uid, key, val) =>
    setTopics(p => p.map(t => t.id === tid
      ? { ...t, units: t.units.map(u => u.id === uid
          ? { ...u, cells: { ...u.cells, [key]: Math.max(0, parseInt(val) || 0) } }
          : u) }
      : t));

  const updateTopicName = (tid, val) =>
    setTopics(p => p.map(t => t.id === tid ? { ...t, name: val } : t));

  const updateUnitName = (tid, uid, val) =>
    setTopics(p => p.map(t => t.id === tid
      ? { ...t, units: t.units.map(u => u.id === uid ? { ...u, name: val } : u) }
      : t));

  /* ── TOTALS ── */
  const calcUnitTotal = (u) => Object.values(u.cells).reduce((a, b) => a + b, 0);
  const calcTopicTotal = (t) => t.units.reduce((s, u) => s + calcUnitTotal(u), 0);
  const grandTotal = topics.reduce((s, t) => s + calcTopicTotal(t), 0);

  /* ── RENDER ── */
  return (
    <div className={styles.wrapper}>
      {/* HEADER */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>
          <ChevronLeft size={18} strokeWidth={3} /> Trở về
        </button>
        <h2 className={styles.title}>Tạo đề nhanh</h2>
      </div>

      {/* TABS */}
      <div className={styles.tabs}>
        {TABS.map(t => (
          <button
            key={t.id}
            className={`${styles.tab} ${activeTab === t.id ? styles.tabActive : ''} ${activeTab > t.id ? styles.tabDone : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className={styles.content}>
        {/* TAB 1: KIẾN THỨC */}
        {activeTab === 1 && (
          <div className={styles.tabPanel}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <label className={styles.label}>Nhập yêu cầu đề thi</label>
                <div className={styles.hintBadge}>
                  <HelpCircle size={14} color="#ffffff" fill="#164e42" /> Gợi ý
                </div>
              </div>
              <textarea
                className={styles.textarea}
                placeholder="VD: Tạo đề kiểm tra 15 phút môn Tin học lớp 11, chương Cơ sở dữ liệu, 10 câu trắc nghiệm..."
                value={promptText}
                onChange={e => setPromptText(e.target.value)}
              />
            </div>

            <div className={styles.card}>
              <label className={styles.label}>Tài liệu tham khảo</label>
              <div
                className={`${styles.dropZone} ${isDragging ? styles.dragging : ''}`}
                onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={e => { e.preventDefault(); setIsDragging(false); addFiles([...e.dataTransfer.files]); }}
                onClick={() => fileInputRef.current?.click()}
              >
                <CloudUpload size={32} color="#164e42" strokeWidth={2} />
                <span>Nhấn hoặc kéo thả file vào đây</span>
                <small>PDF, DOCX, TXT (Tối đa 5 file)</small>
                <input ref={fileInputRef} type="file" multiple hidden onChange={e => addFiles([...e.target.files])} />
              </div>

              {files.length > 0 && (
                <div className={styles.fileList}>
                  {files.map((f, i) => (
                    <div key={f.id} className={styles.fileRow}>
                      <span className={styles.fileNum}>{i + 1}</span>
                      <FileText size={16} color="#64748b" />
                      <span className={styles.fileName}>{f.name}</span>
                      <button className={styles.fileDel} onClick={() => removeFile(f.id)}><X size={14} /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className={styles.actions}>
              <button className={styles.btnPrimary} onClick={() => setActiveTab(2)}>
                Tiếp tục <ChevronLeft size={16} style={{ transform: 'rotate(180deg)' }} />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: MA TRẬN ĐỀ */}
        {activeTab === 2 && (
          <div className={styles.tabPanel}>
            <div className={styles.card}>
              <div className={styles.cardHeaderBetween}>
                <label className={styles.label}>Cấu hình ma trận đề thi</label>
                <button className={styles.btnGhost} onClick={addTopic}>
                  <Plus size={14} /> Thêm chủ đề
                </button>
              </div>

              <div className={styles.matrixWrapper}>
                <table className={styles.matrixTable}>
                  <thead>
                    <tr>
                      <th rowSpan="2" className={styles.thTopic}>Chủ đề</th>
                      <th rowSpan="2" className={styles.thUnit}>Đơn vị KT</th>
                      {QUESTION_TYPES.map(qt => (
                        <th key={qt.key} colSpan="4" className={styles.thType}>{qt.label}</th>
                      ))}
                      <th rowSpan="2" className={styles.thTotal}>Tổng</th>
                      <th rowSpan="2" className={styles.thAction}></th>
                    </tr>
                    <tr>
                      {QUESTION_TYPES.map(qt => (
                        DIFF_LEVELS.map(dl => <th key={`${qt.key}-${dl}`} className={styles.thDiff}>{dl}</th>)
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topics.map(topic => (
                      <React.Fragment key={topic.id}>
                        {topic.units.map((unit, uidx) => (
                          <tr key={unit.id}>
                            {uidx === 0 && (
                              <td rowSpan={topic.units.length} className={styles.tdTopic}>
                                <input
                                  className={styles.topicInput}
                                  value={topic.name}
                                  onChange={e => updateTopicName(topic.id, e.target.value)}
                                />
                              </td>
                            )}
                            <td className={styles.tdUnit}>
                              <div className={styles.unitRow}>
                                <input
                                  className={styles.unitInput}
                                  value={unit.name}
                                  onChange={e => updateUnitName(topic.id, unit.id, e.target.value)}
                                />
                                <button
                                  className={styles.btnIcon}
                                  onClick={() => addUnit(topic.id)}
                                  title="Thêm ĐVKT"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>
                            </td>
                            {QUESTION_TYPES.map(qt => (
                              DIFF_LEVELS.map(dl => (
                                <td key={`${qt.key}-${dl}`} className={styles.tdCell}>
                                  <input
                                    type="number"
                                    min="0"
                                    className={styles.cellInput}
                                    value={unit.cells[`${qt.key}_${dl}`]}
                                    onChange={e => updateCell(topic.id, unit.id, `${qt.key}_${dl}`, e.target.value)}
                                  />
                                </td>
                              ))
                            ))}
                            <td className={styles.tdTotal}>{calcUnitTotal(unit)}</td>
                            <td className={styles.tdAction}>
                              <button
                                className={styles.btnIconDanger}
                                onClick={() => removeUnit(topic.id, unit.id)}
                                disabled={topic.units.length <= 1}
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                        <tr className={styles.topicTotalRow}>
                          <td colSpan={2 + QUESTION_TYPES.length * DIFF_LEVELS.length + 1} className={styles.topicTotalLabel}>
                            Tổng {topic.name}:
                          </td>
                          <td className={styles.topicTotalValue}>{calcTopicTotal(topic)}</td>
                          <td>
                            <button className={styles.btnIconDanger} onClick={() => removeTopic(topic.id)}>
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                    <tr className={styles.grandTotalRow}>
                      <td colSpan={2 + QUESTION_TYPES.length * DIFF_LEVELS.length + 1} className={styles.grandTotalLabel}>
                        TỔNG SỐ CÂU HỎI:
                      </td>
                      <td className={styles.grandTotalValue}>{grandTotal}</td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className={styles.extraNote}>
                <label className={styles.label}>Yêu cầu đặc biệt (tùy chọn)</label>
                <textarea
                  className={styles.textarea}
                  placeholder="VD: Đề thi cần có ít nhất 2 câu hỏi về chuẩn hóa dữ liệu..."
                  value={extraNote}
                  onChange={e => setExtraNote(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.actions}>
              <button className={styles.btnSecondary} onClick={() => setActiveTab(1)}>Quay lại</button>
              <button className={styles.btnPrimary} onClick={() => setActiveTab(3)}>
                Tạo đề bằng AI <ZapIcon />
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: XEM ĐỀ THI */}
        {activeTab === 3 && (
          <div className={styles.tabPanel}>
            <div className={styles.previewToolbar}>
              <span className={styles.previewBadge}><Eye size={14} /> Chế độ xem trước</span>
              <div className={styles.previewActions}>
                <button className={styles.btnGhost} onClick={() => setActiveTab(2)}>Chỉnh sửa ma trận</button>
                <button className={styles.btnPrimary} onClick={() => setActiveTab(4)}>Tiếp tục xuất</button>
              </div>
            </div>

            <div className={styles.paper}>
              <div className={styles.paperHeader}>
                <h2 className={styles.paperTitle}>{MOCK_EXAM.title}</h2>
                <p className={styles.paperMeta}>
                  Môn: {MOCK_EXAM.subject} | Thời gian: {MOCK_EXAM.duration} phút
                </p>
                <div className={styles.studentInfo}>
                  <span>Họ và tên: .........................................................</span>
                  <span>Lớp: .....................</span>
                </div>
              </div>

              {MOCK_EXAM.sections.map((sec, sidx) => (
                <div key={sidx} className={styles.section}>
                  <h3 className={styles.sectionTitle}>{sec.label}</h3>
                  {sec.questions.map((q, qidx) => (
                    <div key={q.id} className={styles.question}>
                      <p className={styles.questionText}>
                        <strong>Câu {qidx + 1}:</strong> {q.text}
                      </p>
                      {q.options && (
                        <div className={styles.options}>
                          {q.options.map(opt => (
                            <div key={opt} className={styles.option}>{opt}</div>
                          ))}
                        </div>
                      )}
                      {!q.options && sec.type !== 'tf' && (
                        <div className={styles.essayLines}>
                          {[1,2,3,4].map(i => <div key={i} className={styles.line} />)}
                        </div>
                      )}
                      {sec.type === 'tf' && (
                        <div className={styles.tfOptions}>
                          <span>☐ Đúng</span>
                          <span>☐ Sai</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: XUẤT / LƯU */}
        {activeTab === 4 && (
          <div className={styles.tabPanel}>
            <div className={styles.card}>
              <label className={styles.label}>Thông tin đề thi</label>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Tên đề thi</label>
                  <input
                    className={styles.input}
                    value={examName}
                    onChange={e => setExamName(e.target.value)}
                    placeholder="VD: Đề kiểm tra cột 10% - HK1"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Lưu vào thư mục</label>
                  <select className={styles.select} value={examFolder} onChange={e => setExamFolder(e.target.value)}>
                    <option>2024-2025 HKI</option>
                    <option>2024-2025 HKII</option>
                    <option>2025-2026 HKI</option>
                  </select>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <label className={styles.label}>Xuất đề thi</label>
              <div className={styles.exportGrid}>
                <div className={styles.exportOption}>
                  <Printer size={24} color="#164e42" />
                  <span>In trực tiếp</span>
                  <button className={styles.btnOutline}>In ngay</button>
                </div>
                <div className={styles.exportOption}>
                  <Download size={24} color="#164e42" />
                  <span>Tải về máy</span>
                  <select className={styles.select} value={exportFmt} onChange={e => setExportFmt(e.target.value)}>
                    <option value="pdf">PDF (.pdf)</option>
                    <option value="word">Word (.docx)</option>
                    <option value="txt">Text (.txt)</option>
                  </select>
                  <button className={styles.btnOutline}>Tải xuống</button>
                </div>
                <div className={styles.exportOption}>
                  <Save size={24} color="#164e42" />
                  <span>Lưu vào hệ thống</span>
                  <button className={styles.btnPrimary}>Lưu đề</button>
                </div>
              </div>
            </div>

            <div className={styles.actions}>
              <button className={styles.btnSecondary} onClick={() => setActiveTab(3)}>Quay lại xem đề</button>
              <button className={styles.btnSuccess} onClick={() => {
                openModal?.({ type: 'alert', title: 'Thành công!', message: 'Đề thi đã được lưu vào hệ thống.' });
                onBack?.();
              }}>
                Hoàn tất <ChevronLeft size={16} style={{ transform: 'rotate(180deg)' }} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ZapIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 4 }}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}