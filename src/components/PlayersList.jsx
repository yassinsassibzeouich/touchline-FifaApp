import PlayerCard from './PlayerCard'

function PlayersList({ players }) {
  return (
    <div className="player-grid">
      {players.map((player) => (
        <PlayerCard
          key={player.name}
          name={player.name}
          team={player.team}
          teamBadge={player.teamBadge}
          nationality={player.nationality}
          jerseyNumber={player.jerseyNumber}
          age={player.age}
          image={player.image}
          position={player.position}
          rating={player.rating}
          stats={player.stats}
          photoCredit={player.photoCredit}
          photoSource={player.photoSource}
          license={player.license}
          licenseUrl={player.licenseUrl}
        />
      ))}
    </div>
  )
}

export default PlayersList
