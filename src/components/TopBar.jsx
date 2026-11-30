function TopBar({ activeNav }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">FIFA <span>/</span> {activeNav}</div>
      <div className="top-actions">
        <span className="live-pill"><i /> LIVE NOW</span>
        <div className="top-avatar">AM</div>
      </div>
    </header>
  )
}

export default TopBar
