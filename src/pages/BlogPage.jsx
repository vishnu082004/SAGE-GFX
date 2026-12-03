import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import blogArticles from '../data/blogArticles'

function BlogPage() {
  return <div className="blog-page">
    <section className="page-hero blog-hero">
      <div className="container">
        <h1 className="page-hero-title">Our Blog.</h1>
        <p className="blog-hero-breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><span aria-current="page">Blog</span></p>
      </div>
    </section>
    <section className="blog-list-section" aria-label="Studio journal articles">
      <div className="container blog-grid">
        {blogArticles.map((article, index) => <Link
          className={`blog-card blog-card--interactive blog-card--tone-${index + 1}`}
          key={article.slug}
          to={`/blog/${article.slug}`}
          style={{ '--blog-accent': article.accent, '--blog-image': `url("${article.image}")` }}
          aria-label={`Read article: ${article.title}`}
        >
          <div className="blog-art">
            <img src={article.image} alt="" loading={index < 3 ? 'eager' : 'lazy'} decoding="async" />
          </div>
          <div className="blog-card-copy">
            <p className="project-type">{article.category}</p>
            <h3>{article.title}</h3>
            <p className="blog-card-summary">{article.summary}</p>
            <span className="blog-card-action">Read article <FiArrowRight aria-hidden="true"/></span>
          </div>
        </Link>)}
      </div>
    </section>
  </div>
}

export default BlogPage

