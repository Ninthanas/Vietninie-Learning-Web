import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import { useLanguage } from '../hooks/useLanguage';

export default function NotFound() {
  const { pick } = useLanguage();
  return (
    <section className="section-block">
      <div className="container">
        <EmptyState icon="🧭" title={pick('404 — Không tìm thấy trang', '404 — 页面不存在')}>
          <div style={{ marginTop: 16 }}><Button to="/">{pick('← Về trang chủ', '← 返回首页')}</Button></div>
        </EmptyState>
      </div>
    </section>
  );
}
