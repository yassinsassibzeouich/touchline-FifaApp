import { CalendarDays, ChevronRight } from 'lucide-react'

function FeatureBanner({ setActiveNav }) {
  return (
    <section className="feature-banner" aria-label="Featured match">
      <div className="feature-image" />
      <div className="feature-content">
        <div className="feature-kicker">
          <span className="live-pip" /> MATCH OF THE DAY
          <span className="feature-divider">/</span> UEFA CHAMPIONS LEAGUE
        </div>
        <h2>El Clásico<br /><span>of Europe.</span></h2>
        <p>Real Madrid <b>vs</b> Manchester City</p>
        <div className="feature-footer">
          <span><CalendarDays /> Today · 20:00 CET</span>
          <a href="#matches" onClick={() => setActiveNav('Matches')}>
            View match centre <ChevronRight />
          </a>
        </div>
      </div>
      <div className="feature-number">01</div>
    </section>
  )
}

export default FeatureBanner
