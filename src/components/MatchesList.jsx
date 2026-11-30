import MatchCard from './MatchCard'

function MatchesList({ matches }) {
  return (
    <div className="matches-list">
      {matches.map((match) => (
        <MatchCard
          key={`${match.home}-${match.away}`}
          home={match.home}
          away={match.away}
          homeBadge={match.homeBadge}
          awayBadge={match.awayBadge}
          score={match.score}
          date={match.date}
          time={match.time}
          status={match.status}
          competition={match.competition}
        />
      ))}
    </div>
  )
}

export default MatchesList
