import { Card } from 'react-bootstrap'

// Toutes les infos du joueur arrivent par les props
function PlayerCard({
  name, team, teamBadge, nationality, jerseyNumber, age, image,
  position, rating, stats, photoCredit, photoSource, license, licenseUrl,
}) {
  return (
    <Card className="player-card gold-player-card">
      <div className="player-art">
        <img
          className="player-photo"
          src={image}
          alt={`Real photo of ${name} wearing a football kit`}
          loading="lazy"
        />
        <div className="player-art-shade" />

        <div className="player-card-top">
          <div className="player-rating">
            <strong>{rating}</strong>
            <span>OVR</span>
            <b>{position}</b>
            <small>{nationality}</small>
          </div>
          <img className="player-team-badge" src={teamBadge} alt={`${team} crest`} />
        </div>

        <div className="player-card-name">
          <span>TOUCHLINE · ULTIMATE XI</span>
          <h3>{name}</h3>
          <p>{team}</p>
        </div>
      </div>

      <div className="player-card-details">
        <div className="player-stats" aria-label={`${name} player attributes`}>
          {stats.map(([label, value]) => (
            <div className="player-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="player-meta">
          <span>{nationality}</span>
          <span>{age} years</span>
          <span>#{jerseyNumber}</span>
        </div>

        <a className="photo-credit" href={photoSource} target="_blank" rel="noreferrer">
          Photo: {photoCredit} · {license}
        </a>
        <a className="sr-only" href={licenseUrl}>Image license</a>
      </div>
    </Card>
  )
}

export default PlayerCard
