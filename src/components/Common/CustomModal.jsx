import React from 'react';
import styles from './CustomModal.module.css';

export default function CustomModal({ 
  isOpen, 
  type = 'alert',
  title, 
  message, 
  inputValue, 
  onInputChange, 
  onConfirm, 
  onCancel 
}) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modalBox}>
        
        {/* HEADER */}
        <div className={styles.header}>
          <img src="/etechs-logo.png" alt="ETECHS" className={styles.logo} />
          <h2 className={styles.brandText}>ETECHS</h2>
        </div>
        
        <div className={styles.divider}></div>

        {/* BODY*/}
        <div className={styles.body}>
          
          {/* Thông báo */}
          {(type === 'alert' || type === 'confirm') && (
            <>
              <p className={styles.titleAlert}>{title || 'Etechs xin thông báo!'}</p>
              <div className={styles.messageBox}>
                {message || 'Nội dung thông báo ...'}
              </div>
            </>
          )}

          {/* Nhập liệu */}
          {type === 'prompt' && (
            <>
              <p className={styles.titlePrompt}>{title || 'Nhập / Đổi tên mới'}</p>
              <input 
                type="text" 
                className={styles.inputField} 
                placeholder="Nhập mới ..." 
                value={inputValue}
                onChange={(e) => onInputChange(e.target.value)}
                autoFocus
              />
            </>
          )}

        </div>

        <div className={styles.divider}></div>

        {/* NÚT BẤM */}
        <div className={styles.footer}>
          {(type === 'prompt' || type === 'confirm') && (
            <button className={styles.btnCancel} onClick={onCancel}>
              Hủy
            </button>
          )}
          <button className={styles.btnConfirm} onClick={onConfirm}>
            {type === 'alert' ? 'Xác nhận' : 'Đồng ý'}
          </button>
        </div>

      </div>
    </div>
  );
}