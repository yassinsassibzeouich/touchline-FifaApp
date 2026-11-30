import { useState } from 'react'
import NavBar from './components/NavBar'
import TopBar from './components/TopBar'
import Welcome from './components/Welcome'
import FeatureBanner from './components/FeatureBanner'
import Matches from './components/Matches'
import Players from './components/Players'
import Footer from './components/Footer'

// images des joueurs
import mbappe from './assets/mbappe.jpg'
import bellingham from './assets/bellingham.jpg'
import haaland from './assets/haaland.jpg'
import yamal from './assets/yamal.jpg'

// logos des clubs
import realMadrid from './assets/real-madrid.svg'
import manCity from './assets/man-city.svg'
import barcelona from './assets/barcelona.svg'
import bayern from './assets/bayern.svg'
import arsenal from './assets/arsenal.svg'
import psg from './assets/psg.svg'

function App() {
  // page active (utilisee par la barre laterale et le fil d'Ariane)
  const [activeNav, setActiveNav] = useState('Overview')

  // Tableau des joueurs
  const players = [
    {
      name: 'Kylian Mbappé',
      team: 'Real Madrid',
      teamBadge: realMadrid,
      nationality: 'France',
      jerseyNumber: 9,
      age: 27,
      image: mbappe,
      position: 'ST',
      rating: '91',
      stats: [['PAC', '97'], ['SHO', '90'], ['PAS', '80'], ['DRI', '92'], ['DEF', '36'], ['PHY', '78']],
      photoCredit: 'Bryan Berlin',
      photoSource: 'https://commons.wikimedia.org/wiki/File:Kylian_Mbappe_France_v_Morocco_9_July_2026-163.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    {
      name: 'Jude Bellingham',
      team: 'Real Madrid',
      teamBadge: realMadrid,
      nationality: 'England',
      jerseyNumber: 5,
      age: 23,
      image: bellingham,
      position: 'CAM',
      rating: '90',
      stats: [['PAC', '80'], ['SHO', '87'], ['PAS', '83'], ['DRI', '88'], ['DEF', '78'], ['PHY', '88']],
      photoCredit: 'Bryan Berlin / WikiPortraits',
      photoSource: 'https://commons.wikimedia.org/wiki/File:Jude_Bellingham_England_v_Ghana_23_June_2026-028.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    {
      name: 'Erling Haaland',
      team: 'Manchester City',
      teamBadge: manCity,
      nationality: 'Norway',
      jerseyNumber: 9,
      age: 26,
      image: haaland,
      position: 'ST',
      rating: '91',
      stats: [['PAC', '89'], ['SHO', '94'], ['PAS', '66'], ['DRI', '80'], ['DEF', '45'], ['PHY', '88']],
      photoCredit: 'pantkiewicz',
      photoSource: 'https://commons.wikimedia.org/wiki/File:Erling-Haaland-2023.jpg',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    },
    {
      name: 'Lamine Yamal',
      team: 'FC Barcelona',
      teamBadge: barcelona,
      nationality: 'Spain',
      jerseyNumber: 19,
      age: 19,
      image: yamal,
      position: 'RW',
      rating: '89',
      stats: [['PAC', '92'], ['SHO', '82'], ['PAS', '85'], ['DRI', '94'], ['DEF', '24'], ['PHY', '60']],
      photoCredit: 'Ministry of the President, Government of Spain',
      photoSource: 'https://www.lamoncloa.gob.es/multimedia/galeriasfotograficas/presidente/Paginas/2024/150724-sanchez-seleccion-espanola-eurocopa.aspx',
      license: 'Source: La Moncloa, 15 July 2024',
      licenseUrl: 'https://www.lamoncloa.gob.es/multimedia/galeriasfotograficas/presidente/Paginas/2024/150724-sanchez-seleccion-espanola-eurocopa.aspx',
    },
  ]

  // Tableau des matchs
  const matches = [
    {
      home: 'Real Madrid',
      away: 'Manchester City',
      homeBadge: realMadrid,
      awayBadge: manCity,
      score: '2 — 1',
      date: 'Today, 29 Nov',
      time: "LIVE · 67'",
      status: 'LIVE',
      competition: 'UEFA Champions League',
    },
    {
      home: 'Barcelona',
      away: 'Bayern Munich',
      homeBadge: barcelona,
      awayBadge: bayern,
      score: '3 — 2',
      date: 'Yesterday, 28 Nov',
      time: 'Full time',
      status: 'FT',
      competition: 'UEFA Champions League',
    },
    {
      home: 'Arsenal',
      away: 'Paris Saint-Germain',
      homeBadge: arsenal,
      awayBadge: psg,
      score: '—',
      date: 'Mon, 1 Dec',
      time: '20:00',
      status: 'UPCOMING',
      competition: 'Premier League',
    },
  ]

  return (
    <main className="fifa-shell">
      <NavBar activeNav={activeNav} setActiveNav={setActiveNav} />

      <div className="main-content" id="top">
        <TopBar activeNav={activeNav} />
        <Welcome />
        <FeatureBanner setActiveNav={setActiveNav} />
        <Matches matches={matches} />
        <Players players={players} />
        <Footer />
      </div>
    </main>
  )
}

export default App
