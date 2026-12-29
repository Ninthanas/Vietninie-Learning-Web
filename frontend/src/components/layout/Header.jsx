import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import Trans from '../common/Trans';
import { LogoMark } from '../mascot/Logo';
import { NAV_ITEMS } from './navItems';
import GameStats from '../common/GameStats';
import { LanguageSwitch } from './HeaderActions';
import AccountMenu from './AccountMenu';

export default function Header() {
  const { t, pick } = useLanguage();
  const { pathname } = useLocation();

  return (
    <header className="site-header">
      <div className="container navbar">
        <Link to="/" className="brand-logo" aria-label={pick('Vietninie – Trang chủ', 'Vietninie – 首页')}>
          <LogoMark size={40} />
          <div>
            <Trans k="brandName">Vietninie</Trans>
            <Trans k="brandTagline" as="small" className="brand-subtitle">越学越辣 • 中越双语</Trans>
          </div>
        </Link>

        <nav className="desktop-main-nav" aria-label={pick('Điều hướng chính', '主导航')}>
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const forced = item.match ? item.match.some((p) => pathname.startsWith(p)) : null;
              return (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={({ isActive }) => ((forced ?? isActive) ? 'active' : '')}>
                    {t(item.key, item.label)}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <GameStats />
          <LanguageSwitch />
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}
