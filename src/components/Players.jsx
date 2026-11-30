import { useState } from 'react'
import { ChevronRight, Search } from 'lucide-react'
import PlayersList from './PlayersList'

function Players({ players }) {
  const [playerFilter, setPlayerFilter] = useState('All players')
  const [search, setSearch] = useState('')

  // on filtre les joueurs selon la recherche et l'onglet choisi
  const filteredPlayers = players.filter((player) => {
    const text = `${player.name} ${player.team} ${player.nationality}`.toLowerCase()
    const matchesSearch = text.includes(search.toLowerCase())

    let matchesType = true
    if (playerFilter === 'Forward') matchesType = ['ST', 'RW'].includes(player.position)
    if (playerFilter === 'Midfielder') matchesType = player.position === 'CAM'

    return matchesSearch && matchesType
  })

  const clearFilters = () => {
    setPlayerFilter('All players')
    setSearch('')
  }

  return (
    <section className="section-block players-section" id="players">
      <div className="section-heading">
        <div>
          <div className="eyebrow">THE PEOPLE</div>
          <h2>Players to watch <span className="sub-count">04</span></h2>
        </div>
        <a className="text-link" href="#players" onClick={clearFilters}>
          View all players <ChevronRight />
        </a>
      </div>

      <div className="player-tools">
        <div className="player-tabs">
          {['All players', 'Forward', 'Midfielder'].map((filter) => (
            <button
              key={filter}
              className={playerFilter === filter ? 'selected' : ''}
              onClick={() => setPlayerFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <label className="search-field">
          <Search />
          <input
            aria-label="Search players"
            placeholder="Search players"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>

      {filteredPlayers.length ? (
        <PlayersList players={filteredPlayers} />
      ) : (
        <div className="empty-state">
          No players match your search. <button onClick={clearFilters}>Clear filters</button>
        </div>
      )}
    </section>
  )
}

export default Players
