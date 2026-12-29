import portrait from '../../assets/abir.jpg'
import BugHunt from './BugHunt.jsx'
import Intro from './Intro.jsx'
import { profile } from '../../data.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <img className="portrait" src={portrait} width="1024" height="1024" alt="Abir Samanta, smiling, in a navy blazer and white shirt" fetchPriority="high" />
      <div className="hero-in">
        <div className="hero-copy">
          <Intro />
          <div className="row">
            <a className="btn fill peach" href="#contact">Get in touch</a>
            <a className="btn fill light" href={profile.resume} download>Download Resume</a>
          </div>
          <BugHunt />
        </div>
      </div>
    </section>
  )
}
