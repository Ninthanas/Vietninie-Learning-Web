import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { useTheme } from '../../hooks/useTheme';
import { useUI } from '../../hooks/useUI';
import { isSfxEnabled, subscribeSfx, toggleSfx } from '../../services/sfx';
import { isBgmEnabled, subscribeBgm, toggleBgm } from '../../services/bgm';
import NavIcon from '../common/NavIcon';
import { PROGRESS_ITEM, SETTINGS_ITEM, SPECIALIZED_ITEM } from './navItems';

const SCRIPT_LABEL = {
  simplified: '简体',
  traditional: '繁體',
  both: '简 + 繁'
};

/** Avatar button + dropdown: everything that is a setting rather than a place to learn. */
export default function AccountMenu() {
  const [open, setOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(() => isSfxEnabled());
  const [bgmOn, setBgmOn] = useState(() => isBgmEnabled());
  const ref = useRef(null);
  const { isLoggedIn, user, openAuthModal, logout } = useAuth();
  const { nativeLang, toggleLanguage, scriptMode, cycleScriptMode, pick } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { openPlacement, openLessons } = useUI();

  useEffect(() => subscribeSfx(setSfxOn), []);
  useEffect(() => subscribeBgm((s) => setBgmOn(s.enabled)), []);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const name = isLoggedIn ? user.display_name || user.username : pick('Khách', '学习者');
  const run = (fn) => () => { setOpen(false); fn(); };

  return (
    <div className="account-menu" ref={ref}>
      <button
        type="button"
        className="account-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={pick('Tài khoản và cài đặt', '账号与设置')}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="account-avatar">{name.trim().charAt(0).toUpperCase()}</span>
        <NavIcon name="chev" size={16} />
      </button>
      {open && (
        <div className="account-panel" role="menu">
          <div className="account-head">{name}</div>
          <Link role="menuitem" to={PROGRESS_ITEM.to} onClick={() => setOpen(false)}>
            {pick('Tiến độ & Nhật ký học tập', '学习进度与日志')}
          </Link>
          <Link role="menuitem" to="/radicals" onClick={() => setOpen(false)}>
            {pick('50 Bộ thủ chữ Hán', '汉字偏旁部首')}
          </Link>
          <Link role="menuitem" to={SPECIALIZED_ITEM.to} onClick={() => setOpen(false)}>
            {pick('Từ vựng chuyên ngành', '行业专业词汇')}
          </Link>
          <button role="menuitem" type="button" onClick={run(openLessons)}>
            {pick('Khoá học 4 bước', '4步核心课程')}
          </button>
          <button role="menuitem" type="button" onClick={run(openPlacement)}>
            {pick('Test trình độ (A1–C2)', '水平定级测试 (A1–C2)')}
          </button>
          <hr />
          <button role="menuitem" type="button" onClick={toggleLanguage}>
            {pick('Hướng học', '学习方向')}: {nativeLang === 'vi' ? 'Tiếng Việt → 中文' : '中文 → 越南语'}
          </button>
          <button role="menuitem" type="button" onClick={cycleScriptMode}>
            {pick('Chữ Hán', '汉字显示')}: {SCRIPT_LABEL[scriptMode]}
          </button>
          <button role="menuitem" type="button" onClick={toggleTheme}>
            {pick('Giao diện', '主题外观')}: {isDark ? pick('Tối → Sáng', '深色 → 浅色') : pick('Sáng → Tối', '浅色 → 深色')}
          </button>
          <button role="menuitem" type="button" data-sfx="custom" onClick={toggleSfx}>
            {pick('Âm thanh bấm', '按键音效')}: {sfxOn ? pick('Bật', '开') : pick('Tắt', '关')}
          </button>
          <button role="menuitem" type="button" onClick={toggleBgm}>
            {pick('Nhạc nền', '背景音乐')}: {bgmOn ? pick('Bật', '开') : pick('Tắt', '关')}
          </button>
          <Link role="menuitem" to={SETTINGS_ITEM.to} onClick={() => setOpen(false)}>
            {pick('Cài đặt & Quản trị', '设置与管理')}
          </Link>
          <hr />
          {isLoggedIn ? (
            <button role="menuitem" type="button" onClick={run(logout)}>{pick('Đăng xuất', '退出登录')}</button>
          ) : (
            <button role="menuitem" type="button" className="account-login" onClick={run(() => openAuthModal('login'))}>
              {pick('Đăng nhập', '登录')}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
