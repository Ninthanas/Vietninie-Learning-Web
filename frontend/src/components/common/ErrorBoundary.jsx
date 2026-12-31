import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (typeof console !== 'undefined' && console.error) {
      console.error('Vietninie ErrorBoundary caught:', error, info);
    }
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  handleHome = () => {
    this.setState({ hasError: false });
    window.location.hash = '#/';
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      let isVi = false;
      try {
        isVi = localStorage.getItem('sentruc_lang') === 'vi';
      } catch {
        /* ignore */
      }
      return (
        <section className="section-block">
          <div className="container" style={{ maxWidth: 520, margin: '64px auto', textAlign: 'center' }}>
            <div className="card" style={{ padding: '32px 24px', display: 'grid', gap: 14 }}>
              <div style={{ fontSize: '2.2rem' }} aria-hidden="true">🧭</div>
              <h1 style={{ fontSize: '1.35rem', fontWeight: 800 }}>
                {isVi ? 'Đã xảy ra sự cố nhỏ' : '页面遇到一点小问题'}
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                {isVi
                  ? 'Bạn thử tải lại trang hoặc quay về trang chủ nhé. Tiến độ học vẫn được giữ an toàn.'
                  : '请刷新页面或返回首页重试，你的学习进度仍然安全保存。'}
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginTop: 6 }}>
                <button type="button" className="btn btn-primary" onClick={this.handleReload}>
                  {isVi ? 'Tải lại trang' : '刷新页面'}
                </button>
                <button type="button" className="btn btn-outline" onClick={this.handleHome}>
                  {isVi ? 'Về trang chủ' : '返回首页'}
                </button>
              </div>
            </div>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
