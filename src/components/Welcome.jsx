import { Trophy } from 'lucide-react'

function Welcome() {
  return (
    <section className="welcome">
      <div>
        <div className="eyebrow">
          <span className="eyebrow-line" /> SUNDAY, NOVEMBER 29, 2026
        </div>
        <h1>
          The beautiful game,<br />
          <em>beautifully followed.</em>
        </h1>
        <p>Your home for the players, fixtures and moments that matter.</p>
      </div>
      <div className="welcome-mark"><Trophy /></div>
    </section>
  )
}

export default Welcome
