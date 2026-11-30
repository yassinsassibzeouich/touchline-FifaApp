import { useState } from 'react'
import MatchesList from './MatchesList'

function Matches({ matches }) {
  const [matchFilter, setMatchFilter] = useState('All matches')

  // on filtre les matchs selon le bouton choisi
  const filteredMatches = matches.filter((match) => {
    if (matchFilter === 'Live') return match.status === 'LIVE'
    if (matchFilter === 'Upcoming') return match.status === 'UPCOMING'
    return true
  })

  return (
    <section className="section-block" id="matches">
      <div className="section-heading">
        <div>
          <div className="eyebrow">THE ACTION</div>
          <h2>Fixtures & results</h2>
        </div>
        <div className="filters">
          {['All matches', 'Live', 'Upcoming'].map((filter) => (
            <button
              key={filter}
              onClick={() => setMatchFilter(filter)}
              className={matchFilter === filter ? 'selected' : ''}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <MatchesList matches={filteredMatches} />
    </section>
  )
}

export default Matches
