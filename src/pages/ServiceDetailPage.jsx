import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import servicesData from '../data/services'
import { websiteProjects, seoClientLogos, smmClientLogos } from '../data/portfolio'
import { serviceDetailContent, strategicPrinciples, deliveryProcess } from '../data/serviceDetailContent'
import AboutClosing from '../components/AboutClosing'
import smmAboutImage from '../assets/images/service image 4.webp'
import smmHeroImage from '../assets/images/a58ffe0f-ad4f-4b92-86de-92cb9806180a.png'

function ToolkitMarquee({ tools }) {
  const rows = [tools, tools]
  return <div className="detail-toolkit-marquee" aria-label="Digital marketing toolkit">
    {rows.map((row, rowIndex) => <div className={`detail-toolkit-row detail-toolkit-row--${rowIndex + 1}`} key={rowIndex} aria-hidden="true">
      <div className="detail-toolkit-track">
        {[...row, ...row].map((name, itemIndex) => <span className="detail-toolkit-pill" key={`${name}-${itemIndex}`}>
          <span>{name}</span>
        </span>)}
      </div>
    </div>)}
  </div>
}

function ServiceHeroTextReveal({ lines, description, headingClass = '', eyebrow = '' }) {
  const copyRef = useRef(null)
  const headingRef = useRef(null)
  const paragraphRef = useRef(null)

  useLayoutEffect(() => {
    const copy = copyRef.current
    const headingNode = headingRef.current
    const paragraphNode = paragraphRef.current
    if (!copy || !headingNode || !paragraphNode) return undefined

    copy.classList.add('is-ready')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      copy.classList.add('is-reduced', 'is-heading-visible', 'is-paragraph-visible')
      return undefined
    }

    if (!('IntersectionObserver' in window)) {
      copy.classList.add('is-heading-visible', 'is-paragraph-visible')
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        copy.classList.add(entry.target === headingNode ? 'is-heading-visible' : 'is-paragraph-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.15 })
    observer.observe(headingNode)
    observer.observe(paragraphNode)

    return () => {
      observer.disconnect()
    }
  }, [])

  const heading = [eyebrow, ...lines].filter(Boolean).join(' ')
  const headingFirstLine = lines[0]
  const headingSecondLine = lines[1]
  const headingThirdLine = lines.slice(2).join(' ')
  const headingWords = headingSecondLine.split(/\s+/)
  const descriptionWords = description.split(/\s+/)

  return <div ref={copyRef} className="service-detail-seo-animated-copy">
    <h1 ref={headingRef} className={`service-detail-seo-animated-heading ${headingClass}`}>
      <span className="service-detail-seo-sr-only">{heading}</span>
      <span className="service-detail-seo-heading-visual" aria-hidden="true">
        {eyebrow && <span className="service-detail-seo-heading-eyebrow">{eyebrow}</span>}
        <span className="service-detail-seo-heading-first-line">{headingFirstLine}</span>
        <span className="service-detail-seo-heading-second-line">
          {headingWords.map((word, index) => <span className="service-detail-seo-heading-word" style={{ '--seo-word-index': index }} key={`${word}-${index}`}>{word}</span>).reduce((items, word, index) => index ? [...items, ' ', word] : [word], [])}
        </span>
        <span className="service-detail-seo-heading-third-line">{headingThirdLine}</span>
      </span>
    </h1>
    <p ref={paragraphRef} className="service-detail-summary service-detail-seo-animated-paragraph">
      <span className="service-detail-seo-sr-only">{description}</span>
      <span className="service-detail-seo-paragraph-visual" aria-hidden="true">
        {descriptionWords.map((word, index) => <span className="service-detail-seo-paragraph-word" style={{ '--seo-paragraph-word-index': index }} key={`${word}-${index}`}>{word}</span>).reduce((items, word, index) => index ? [...items, ' ', word] : [word], [])}
      </span>
    </p>
  </div>
}

function ServiceAboutSection({ title, description, image }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    if (!('IntersectionObserver' in window)) {
      section.classList.add('is-revealed')
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      section.classList.add('is-revealed')
      observer.disconnect()
    }, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return <section ref={sectionRef} className="service-detail-about service-detail-about--reveal" aria-labelledby="service-about-heading">
    <div className="service-detail-about-aside">
      <div className="service-detail-section-label">02 / ABOUT OUR SERVICE</div>
      {image && <img className="service-detail-about-image" src={image} alt="Social media marketing sign with growth and audience engagement goals" loading="lazy" />}
    </div>
    <div>
      <h2 id="service-about-heading">What {title.trim()} is and why it matters.</h2>
      <p>{description}</p>
    </div>
  </section>
}

function ServiceWorkSection({ service }) {
  const clientLogos = service.slug === 'seo' ? seoClientLogos : service.slug === 'social-media-marketing' ? smmClientLogos : null
  const projects = clientLogos ? [] : websiteProjects.slice(0, 6).map(([name, url]) => ({ name, url }))

  return <section className="service-detail-work" aria-labelledby="service-work-heading">
    <header className="service-detail-heading">
      <p className="service-detail-section-label">09 / OUR WORK / CASE STUDIES</p>
      <h2 id="service-work-heading">Selected projects and client work.</h2>
      <p>Explore public examples of Sage GFX work. Published project outcomes are shown where available.</p>
    </header>
    {service.slug === 'seo' && <article className="service-detail-case-highlight">
      <div><span>LOCAL SEO / HEALTHCARE</span><h3>Dr. M. Kolappa Pillai Siddha Clinic</h3><p>Published case study reports 1,500+ business profile visitors and 60+ organic calls in three months.</p></div>
      <Link to="/case-studies">View the case study <FiArrowUpRight aria-hidden="true" /></Link>
    </article>}
    {clientLogos ? <div className="service-detail-client-logos">
      {clientLogos.slice(0, 8).map((logo, index) => <div className="service-detail-client-logo" key={`${service.slug}-${index}`}>
        <img src={logo} alt="Sage GFX client" loading="lazy" />
      </div>)}
    </div> : <div className="service-detail-project-grid">
      {projects.map(({ name, url }) => <a className="service-detail-project-link" href={url} target="_blank" rel="noreferrer" key={url}>
        <span>{name}</span><FiArrowUpRight aria-hidden="true" />
      </a>)}
    </div>}
    <Link className="service-detail-text-link" to={service.slug === 'seo' ? '/case-studies' : '/our-projects'}>
      {service.slug === 'seo' ? 'Explore case studies' : 'Explore project work'} <FiArrowRight aria-hidden="true" />
    </Link>
  </section>
}

function ServiceDetailPage() {
  const { slug = '' } = useParams()
  const service = servicesData.find((item) => item.slug.trim() === slug.trim())

  if (!service) return <Navigate to="/services" replace />

  const isSocialMediaMarketing = service.slug === 'social-media-marketing'
  const isSearchEngineOptimization = service.slug === 'seo'
  const pageContent = serviceDetailContent[service.slug]
  const serviceSolutions = pageContent.solutions || service.details || []
  const solutionDescriptions = pageContent.solutionDescriptions || service.detailDescriptions || service.sections?.map(({ content }) => content) || []

  return (
    <div className="service-detail-page service-detail-structured">
      <section className={`service-detail-hero${isSocialMediaMarketing ? ' service-detail-hero--smm' : ''}${isSearchEngineOptimization ? ' service-detail-hero--seo' : ''}`} style={{ '--service-detail-image': `url("${service.image}")` }}>
        <div className="service-detail-hero-inner">
          {isSocialMediaMarketing ? <>
            <div className="service-detail-smm-copy">
              <ServiceHeroTextReveal
                lines={['Brand Building. Connecting', 'with Your Audience.', 'Growing through Social Media.']}
                headingClass="service-detail-smm-title"
                // eyebrow="SOCIAL MEDIA MARKETING THAT HELPS YOUR BRAND PROGRESS"
                description="We build a social media strategy around your audience and goals—from content creation and scheduling to community engagement and campaign management—so every post supports lasting brand growth."
              />
              {/* <a className="service-detail-primary" href="#service-contact">Discuss your project <FiArrowUpRight aria-hidden="true" /></a> */}
            </div>
            <div className="service-detail-smm-visual">
              <img src={smmHeroImage} alt="3D smartphone, megaphone, and social engagement icons illustrating social media marketing" fetchPriority="high" />
            </div>
          </> : <>
            {isSearchEngineOptimization ? <div className="service-detail-seo-hero-layout">
              <ServiceHeroTextReveal
                lines={['SEO Agency in Chennai –', 'Grow Your Business with', 'Strategic SEO Services']}
                description="We help businesses strengthen their online presence through keyword research, technical SEO, on-page optimization, quality content and effective link-building strategies. Our approach focuses on understanding your business, reaching the right audience and building sustainable organic growth."
              />
              <div className="service-detail-seo-hero-visual">
                <img src={smmHeroImage} alt="3D smartphone, analytics and audience icons with a megaphone" fetchPriority="high" />
              </div>
            </div> : <>
              <Link className="service-detail-back" to="/services"><FiArrowLeft aria-hidden="true" /> All services</Link>
              <p className="service-detail-kicker">SAGE GFX / DIGITAL SERVICES</p>
              <h1>{service.title.trim()}</h1>
              <p className="service-detail-summary">{service.description}</p>
              <a className="service-detail-primary" href="#service-contact">Discuss your project <FiArrowUpRight aria-hidden="true" /></a>
            </>}
          </>}
        </div>
      </section>

      <div className="service-detail-body">
        <ServiceAboutSection title={service.title} description={service.description} image={isSocialMediaMarketing ? smmAboutImage : undefined} />

        <section className="service-detail-solutions" aria-labelledby="service-solutions-heading">
          <header className="service-detail-heading">
            <p className="service-detail-section-label">03 / OUR SERVICE SOLUTIONS</p>
            <h2 id="service-solutions-heading">What Sage GFX provides for {service.title.trim()}.</h2>
          </header>
          <div className="service-detail-solution-grid">
            {serviceSolutions.map((solution, index) => <article key={solution}>
              <span className="service-detail-solution-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{solution}</h3>
              <p>{solutionDescriptions[index] || service.detailExpansions?.[index] || ('A scoped ' + service.title.trim().toLowerCase() + ' deliverable, planned around your audience and agreed goals.')}</p>
            </article>)}
          </div>
        </section>

        <section className="service-detail-need" aria-labelledby="service-need-heading">
          <header className="service-detail-heading">
            <p className="service-detail-section-label">04 / WHY DOES YOUR BUSINESS NEED THIS SERVICE?</p>
            <h2 id="service-need-heading">Challenges to address and opportunities to build on.</h2>
          </header>
          <div className="service-detail-need-grid">
            {pageContent.challenges.map(([title, text], index) => <article key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </section>

        <section className="service-detail-strategy" aria-labelledby="service-strategy-heading">
          <header className="service-detail-heading">
            <p className="service-detail-section-label">05 / OUR STRATEGIC APPROACH</p>
            <h2 id="service-strategy-heading">A considered plan for {service.title.trim()}.</h2>
          </header>
          <div className="service-detail-strategy-grid">
            {strategicPrinciples.map(({ title, text }, index) => <article key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </section>

        <section className="service-detail-process" aria-labelledby="service-process-heading">
          <header className="service-detail-heading">
            <p className="service-detail-section-label">06 / OUR PROCESS / HOW WE WORK</p>
            <h2 id="service-process-heading">Clear steps from first conversation to review.</h2>
          </header>
          <ol className="service-detail-process-list">
            {deliveryProcess.map(({ title, text }, index) => <li key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{title}</h3><p>{text} We apply this step to your {service.title.trim().toLowerCase()} scope and keep decisions visible.</p></div>
            </li>)}
          </ol>
        </section>

        <section className="service-detail-toolkit" aria-labelledby="service-toolkit-heading">
          <header className="service-detail-heading">
            <p className="detail-toolkit-eyebrow"><span aria-hidden="true" />07 / PLATFORMS / TOOLS / TECHNOLOGIES</p>
            <h2 id="service-toolkit-heading">Tools selected for <span>{service.title.trim()}</span></h2>
          </header>
          <p className="detail-toolkit-intro">Platforms are selected to fit the service scope, access, and measurement needs for your project.</p>
          <ToolkitMarquee tools={pageContent.tools} />
        </section>

        <section className="service-detail-why-choose" aria-labelledby="service-why-choose-heading">
          <header className="service-detail-heading">
            <p className="service-detail-section-label">08 / WHY CHOOSE SAGE GFX?</p>
            <h2 id="service-why-choose-heading">A partner that keeps the work clear and connected.</h2>
          </header>
          <div className="service-detail-why-choose-grid">
            <article><h3>Relevant expertise</h3><p>Our team brings creative and technical skills together around the requirements of your project.</p></article>
            <article><h3>A strategy for your business</h3><p>Recommendations are shaped around your audience, priorities, resources, and goals.</p></article>
            <article><h3>Clear communication</h3><p>Scope, decisions, and progress are shared in practical language throughout the work.</p></article>
            <article><h3>Useful reporting</h3><p>We review agreed measures and explain what they mean for the next set of decisions.</p></article>
          </div>
        </section>

        <ServiceWorkSection service={service} />

        <section className="service-detail-industries" aria-labelledby="service-industries-heading">
          <header className="service-detail-heading">
            <p className="service-detail-section-label">10 / INDUSTRIES WE SERVE</p>
            <h2 id="service-industries-heading">Experience across different business needs.</h2>
          </header>
          <ul>{pageContent.industries.map((industry) => <li key={industry}>{industry}</li>)}</ul>
        </section>

        <section className="service-detail-faq" aria-labelledby="service-faq-heading">
          <header className="service-detail-heading">
            <p className="service-detail-section-label">11 / FREQUENTLY ASKED QUESTIONS</p>
            <h2 id="service-faq-heading">Questions about {service.title.trim()}?</h2>
          </header>
          <div className="service-detail-faq-list">
            {pageContent.faqs.map(({ question, answer }) => <details key={question}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>)}
          </div>
        </section>

      </div>
      <div className="about-page service-detail-about-cta">
        <AboutClosing id="service-contact" />
      </div>
    </div>
  )
}

export default ServiceDetailPage
