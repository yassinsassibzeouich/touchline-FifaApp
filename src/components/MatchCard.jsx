import { Card } from 'react-bootstrap'
import { CalendarDays, ChevronRight, Clock3 } from 'lucide-react'

// Toutes les infos du match arrivent par les props
function MatchCard({ home, away, homeBadge, awayBadge, score, date, time, status, competition }) {
  return (
    <Card className="match-card">
      <Card.Body>
        <div className="match-top">
          <span>{competition}</span>
          <span className={`match-status ${status.toLowerCase()}`}>
            {status === 'LIVE' && <i />}
            {status}
          </span>
        </div>

        <div className="match-scoreline">
          <div className="club">
            <img className="club-crest" src={homeBadge} alt={`${home} crest`} />
            <span>{home}</span>
          </div>
          <strong>{score}</strong>
          <div className="club away">
            <span>{away}</span>
            <img className="club-crest" src={awayBadge} alt={`${away} crest`} />
          </div>
        </div>

        <div className="match-bottom">
          <span><CalendarDays />{date}</span>
          <span><Clock3 />{time}</span>
          <a href="#matches" aria-label={`View ${home} versus ${away}`} className="icon-link">
            <ChevronRight />
          </a>
        </div>
      </Card.Body>
    </Card>
  )
}

export default MatchCard
