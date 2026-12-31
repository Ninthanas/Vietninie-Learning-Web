// Single source of truth for navigation: 5 main areas (desktop header + mobile bottom bar).
export const NAV_ITEMS = [
  { to: '/', key: 'home', label: '首页', icon: 'home', end: true },
  { to: '/vocabulary', key: 'vocabulary', label: '词汇', icon: 'book', match: ['/vocabulary', '/specialized', '/radicals'] },
  { to: '/grammar', key: 'grammar', label: '语法', icon: 'lines' },
  { to: '/practice', key: 'practice', label: '练习', icon: 'bolt', match: ['/practice', '/quiz', '/listening', '/conversation', '/arcade'] },
  { to: '/progress', key: 'myLearning', label: '学习日志', icon: 'user' }
];

export const SETTINGS_ITEM = { to: '/settings', key: 'settings', label: '设置' };
export const PROGRESS_ITEM = { to: '/progress', key: 'myLearning', label: '学习日志' };
export const SPECIALIZED_ITEM = { to: '/specialized', key: 'specialized', label: '专业词汇' };
