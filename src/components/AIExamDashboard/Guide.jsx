import React, { useState } from 'react';
import styles from './Guide.module.css';
import {
  BookOpen, Star, Mail, ExternalLink,
  CheckCircle, Zap, FileText, Network,
  Landmark, Users, Shield, Info
} from 'lucide-react';

/* ─── DATA ──── */
const SECTIONS = [
  { id: 'about',    label: 'Giới thiệu',         icon: Info      },
  { id: 'features', label: 'Tính năng',           icon: Star      },
  { id: 'howto',    label: 'Hướng dẫn sử dụng',  icon: BookOpen  },
  { id: 'contact',  label: 'Liên hệ & Hỗ trợ',  icon: Mail      },
];

const FEATURES = [
  { icon: Zap,      title: 'Tạo đề nhanh',         desc: 'Tạo đề thi AI trong vài giây từ tài liệu của bạn.' },
  { icon: FileText, title: 'Tạo đề cương',          desc: 'Sinh đề cương ôn tập tự động theo chủ đề và môn học.' },
  { icon: Network,  title: 'Tạo đề với ma trận',    desc: 'Xây dựng đề thi theo ma trận đánh giá năng lực chuẩn.' },
  { icon: Landmark, title: 'Ngân hàng câu hỏi',     desc: 'Quản lý, tìm kiếm và tái sử dụng câu hỏi đã tạo.' },
  { icon: FileText, title: 'Chương trình GDPT',     desc: 'Đề thi bám sát chương trình giáo dục phổ thông mới.' },
  { icon: Users,    title: 'Quản lý người dùng',    desc: 'Hệ thống phân quyền admin và giáo viên linh hoạt.' },
];

const HOW_TO_STEPS = [
  { step: 1, icon: Shield,      title: 'Đăng nhập tài khoản',   desc: 'Sử dụng email và mật khẩu được cấp bởi quản trị viên để đăng nhập vào hệ thống.' },
  { step: 2, icon: Star,        title: 'Chọn chức năng',         desc: 'Từ menu bên trái, chọn chức năng bạn muốn: Tạo đề nhanh, Tạo đề cương, v.v.' },
  { step: 3, icon: FileText,    title: 'Tải lên tài liệu',       desc: 'Upload tài liệu tham khảo (PDF, Word, TXT) vào Ngân hàng tài liệu để AI phân tích.' },
  { step: 4, icon: Network,     title: 'Cấu hình đề thi',        desc: 'Điền thông tin: môn học, số câu hỏi, độ khó, loại câu hỏi và tài liệu tham khảo.' },
  { step: 5, icon: Zap,         title: 'Sinh đề bằng AI',        desc: 'Nhấn "Tạo đề" và chờ AI xử lý. Hệ thống tự động sinh đề theo cấu hình của bạn.' },
  { step: 6, icon: CheckCircle, title: 'Xuất và in đề',          desc: 'Xem trước, chỉnh sửa nếu cần, rồi xuất ra PDF, Word hoặc in trực tiếp.' },
];

/* ─── MAIN COMPONENT ────── */
export default function Guide() {
  const [activeSection, setActiveSection] = useState('about');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className={styles.container}>

      {/* LEFT SIDEBAR */}
      <div className={styles.sidebar}>
        <div className={styles.sidebarTitle}>ETECHS Help</div>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Tìm kiếm hướng dẫn..."
            className={styles.searchInput}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <nav className={styles.nav}>
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`${styles.navItem} ${activeSection === id ? styles.active : ''}`}
              onClick={() => setActiveSection(id)}
            >
              <Icon size={17} strokeWidth={2} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div className={styles.main}>
        {activeSection === 'about'    && <AboutSection />}
        {activeSection === 'features' && <FeaturesSection />}
        {activeSection === 'howto'    && <HowToSection />}
        {activeSection === 'contact'  && <ContactSection />}
      </div>

    </div>
  );
}

/* ─── ABOUT ───────── */
function AboutSection() {
  return (
    <div className={styles.section}>
      <p className={styles.sectionLabel}>Giới thiệu về ETECHS</p>

      <div className={styles.card}>
        <div className={styles.appHeader}>
          <img src="/etechs-logo.png" alt="ETECHS" className={styles.appLogo} />
          <div>
            <h2 className={styles.appName}>ETECHS AI Exam System</h2>
          </div>
        </div>

        <div className={styles.statusRow}>
          <CheckCircle size={17} color="#1b8b5e" />
          <span className={styles.statusText}>Hệ thống đang hoạt động bình thường</span>
        </div>

        <div className={styles.divider} />
        <LinkRow label="Tài liệu hướng dẫn chi tiết" />
        <div className={styles.divider} />
        <LinkRow label="Báo cáo sự cố" />
        <div className={styles.divider} />
        <LinkRow label="Chính sách bảo mật" />
      </div>

      <div className={`${styles.card} ${styles.cardMuted}`}>
        <p className={styles.copyright}>ETECHS AI Exam System</p>
        <p className={styles.copyright}>Bản quyền © 2025 ETECHS. Mọi quyền được bảo lưu.</p>
        <p className={styles.copyrightMuted} style={{ marginTop: '0.75rem' }}>
          Hệ thống được xây dựng nhằm hỗ trợ giáo viên tạo đề thi tự động bằng trí tuệ nhân tạo,
          giúp tiết kiệm thời gian và nâng cao chất lượng giảng dạy.
        </p>
        <a className={styles.link} href="#">Điều khoản dịch vụ</a>
      </div>
    </div>
  );
}

function LinkRow({ label }) {
  return (
    <div className={styles.linkRow}>
      <span>{label}</span>
      <ExternalLink size={15} color="#94a3b8" />
    </div>
  );
}

/* ─── FEATURES ───── */
function FeaturesSection() {
  return (
    <div className={styles.section}>
      <p className={styles.sectionLabel}>Tính năng của ETECHS</p>
      <div className={styles.featureList}>
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Icon size={20} strokeWidth={2} color="#1b8b5e" />
            </div>
            <div>
              <h3 className={styles.featureTitle}>{title}</h3>
              <p className={styles.featureDesc}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── HOW-TO ──── */
function HowToSection() {
  return (
    <div className={styles.section}>
      <p className={styles.sectionLabel}>Hướng dẫn sử dụng từng bước</p>
      <div className={styles.card}>
        <p className={styles.howtoIntro}>
          Làm theo các bước dưới đây để bắt đầu sử dụng ETECHS AI Exam~
        </p>
        {HOW_TO_STEPS.map(({ step, title, desc, icon: Icon }, idx) => (
          <React.Fragment key={step}>
            <div className={styles.stepRow}>
              <div className={styles.stepBadge}>{step}</div>
              <div className={styles.stepContent}>
                <div className={styles.stepTitle}>
                  <Icon size={15} color="#1b8b5e" />
                  <strong>{title}</strong>
                </div>
                <p className={styles.stepDesc}>{desc}</p>
              </div>
            </div>
            {idx < HOW_TO_STEPS.length - 1 && <div className={styles.divider} />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/* ─── CONTACT ──── */
function ContactSection() {
  return (
    <div className={styles.section}>
      <p className={styles.sectionLabel}>Liên hệ & Hỗ trợ</p>

      <div className={styles.card}>
        <div className={styles.contactRow}>
          <Mail size={20} color="#1b8b5e" />
          <div>
            <p className={styles.contactLabel}>Email hỗ trợ</p>
            <a className={styles.link} href="mailto:support@etechs.vn">support@etechs.vn</a>
          </div>
        </div>
        <div className={styles.divider} />
        <div className={styles.contactRow}>
          <Shield size={20} color="#1b8b5e" />
          <div>
            <p className={styles.contactLabel}>Báo cáo sự cố</p>
            <a className={styles.link} href="#">Gửi báo cáo lỗi</a>
          </div>
        </div>
        <div className={styles.divider} />
        <div className={styles.contactRow}>
          <BookOpen size={20} color="#1b8b5e" />
          <div>
            <p className={styles.contactLabel}>Tài liệu hướng dẫn</p>
            <a className={styles.link} href="#">docs.etechs.vn</a>
          </div>
        </div>
      </div>

      <div className={`${styles.card} ${styles.cardMuted}`}>
        <p className={styles.copyright}>Giờ hỗ trợ: Thứ 2 – Thứ 6, 8:00 – 17:30</p>
        <p className={styles.copyrightMuted} style={{ marginTop: '0.5rem' }}>
          Đội ngũ ETECHS luôn sẵn sàng hỗ trợ. Nếu gặp vấn đề ngoài giờ, vui lòng gửi email
          và chúng tôi sẽ phản hồi trong vòng 24 giờ.
        </p>
      </div>
    </div>
  );
}