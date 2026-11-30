import { useState } from 'react'
import { ChevronRight, CirclePlay, Star, Trophy, Users } from 'lucide-react'

function NavBar({ activeNav, setActiveNav }) {
  const [saved, setSaved] = useState(false)

  const links = [
    { label: 'Overview', icon: Trophy },
    { label: 'Players', icon: Users },
    { label: 'Matches', icon: CirclePlay },
  ]

  return (
    <aside className="sidebar">
      <a className="brand" href="#top" onClick={() => setActiveNav('Overview')}>
        <span className="brand-mark"><span /></span>
        <span>
          touchline
          <small>FOOTBALL, IN FOCUS</small>
        </span>
      </a>

      <div className="side-label">MENU</div>
      <nav className="side-nav" aria-label="Main navigation">
        {links.map(({ label, icon: Icon }) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            onClick={() => setActiveNav(label)}
            className={activeNav === label ? 'active' : ''}
          >
            <Icon />
            {label}
            {label === 'Matches' && <span className="nav-count">3</span>}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="season-card">
          <span>SEASON 2025/26</span>
          <strong>Every match<br />has a story.</strong>
          <a href="#matches" onClick={() => setActiveNav('Matches')}>
            Explore fixtures <ChevronRight />
          </a>
        </div>

        <div className="profile">
          <div className="avatar">AM</div>
          <div>
            <strong>Alex Morgan</strong>
            <small>Football fan</small>
          </div>
          <button
            aria-label="Save profile"
            onClick={() => setSaved(!saved)}
            className={`profile-star ${saved ? 'is-saved' : ''}`}
          >
            <Star fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </aside>
  )
}

export default NavBar
