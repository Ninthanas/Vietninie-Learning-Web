import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { LogoMark } from '../mascot/Logo';

export default function Footer() {
  const { pick } = useLanguage();

  return (
    <footer className="site-footer">
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16
        }}
      >
        <div className="brand-logo" style={{ gap: 10 }}>
          <LogoMark size={32} />
          <span style={{ fontWeight: 700 }}>Vietninie 越学越辣</span>
        </div>

        <nav style={{ display: 'flex', gap: 20, flexWrap: 'wrap', fontSize: '0.9rem' }}>
          <Link to="/vocabulary">{pick('Từ vựng', '词汇')}</Link>
          <Link to="/grammar">{pick('Ngữ pháp', '语法')}</Link>
          <Link to="/practice">{pick('Luyện tập', '练习')}</Link>
          <Link to="/settings">{pick('Cài đặt', '设置')}</Link>
        </nav>

        <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
          © 2026 Vietninie · Ninthanas
        </span>
      </div>
    </footer>
  );
}
