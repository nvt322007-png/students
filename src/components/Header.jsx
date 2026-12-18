function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">L</div>
          <div>
            <h1>Letters Social</h1>
            <p>Bảng tin lớp Ứng dụng Web</p>
          </div>
        </div>
        <span className="live-status"><span aria-hidden="true" /> Đang hoạt động</span>
      </div>
    </header>
  );
}
export default Header;
