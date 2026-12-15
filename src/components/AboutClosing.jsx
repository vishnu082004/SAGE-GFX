import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import '../styles/about-page-refresh.css'

function AboutClosing({ id = 'about-closing-title' }) {
  return <section className="about-closing" id={id} aria-labelledby={`${id}-heading`}>
    <div className="about-closing__copy">
      <h2 className="about-closing__title" id={`${id}-heading`}>Start Your Next Level of <span>Growth With Us</span></h2>
      <p className="about-closing__description">Every company has its own story, unique challenge, and vision. At Sage GFX, we combine creativity, strategy, and technology to take your visions into success.</p>
      <div className="about-closing__actions">
        <Link to="/contact" className="about-closing__button about-closing__button--primary">Talk to our team <FiArrowRight aria-hidden="true" /></Link>
        <Link to="/case-studies" className="about-closing__button about-closing__button--secondary">See our results</Link>
      </div>
    </div>
  </section>
}

export default AboutClosing
