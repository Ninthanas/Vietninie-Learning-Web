import { useState } from 'react';
import Trans from '../common/Trans';

const FAQS = [
  ['faq1Q', 'faq1A', 'Làm sao để đổi giữa học tiếng Trung và học tiếng Việt?', 'Bấm nút "VI ⇄ 中" trên góc phải để đổi ngay giữa học tiếng Trung và học tiếng Việt.'],
  ['faq2Q', 'faq2A', 'Ôn từ bằng Flashcard hoạt động thế nào?', 'Sau khi lật thẻ, bạn tự chọn mức độ nhớ. Những từ hay quên sẽ được đưa lên trước trong các lượt ôn sau.'],
  ['faq3Q', 'faq3A', 'Không có mạng hoặc điện thoại vẫn nghe phát âm được chứ?', 'Được. Trang web dùng giọng đọc trực tiếp trên trình duyệt và có nút 0.75x để nghe chậm từng câu.']
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq-section">
      <Trans k="faqTitle" as="h2" className="faq-heading">常见问题</Trans>
      <div className="faq-list">
        {FAQS.map(([qk, ak, q, a], i) => (
          <div key={qk} className={`faq-item ${open === i ? 'open' : ''}`}>
            <button type="button" className="faq-question" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <Trans k={qk}>{q}</Trans>
              <span aria-hidden="true">▾</span>
            </button>
            <Trans k={ak} as="div" className="faq-answer">{a}</Trans>
          </div>
        ))}
      </div>
    </section>
  );
}
