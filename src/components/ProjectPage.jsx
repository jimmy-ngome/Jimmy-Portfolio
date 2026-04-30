import { useState, useEffect, useRef } from 'react'
import '../styles/ProjectPage.css'

function ProjectPage({ project }) {
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [panStyle, setPanStyle] = useState({})
  const mediaRef = useRef(null)
  const images = project.images || []
  const hasMedia = project.video || images.length > 0 || project.github || project.demo

  const handleMouseMove = (e) => {
    const rect = mediaRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const moveX = (x - 0.5) * -20
    const moveY = (y - 0.5) * -20
    setPanStyle({
      transform: `scale(1.15) translate(${moveX}px, ${moveY}px)`,
    })
  }

  const handleMouseLeave = () => {
    setPanStyle({})
  }

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(() => {
      setCarouselIndex(i => (i + 1) % images.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [images.length])

  return (
    <div className="project-page-wrapper">
      <h1 className="main-title">{project.title}</h1>
      <div className="project-layout">
        <div className="project-description">
          {project.description && (
            <div className="project-description-section">
              <h3>Description</h3>
              <p>{project.description}</p>
            </div>
          )}
          {project.objectif && (
            <div className="project-description-section">
              <h3>Objectif</h3>
              <p>{project.objectif}</p>
            </div>
          )}
          {project.learned && (
            <div className="project-description-section">
              <h3>Ce que j'ai appris</h3>
              <p>{project.learned}</p>
            </div>
          )}
        </div>
        <div className="project-stats">
          <div className="stat-box">
            <div className="stat-label">
              Difficulté ressentie: <span>{project.difficulty}/10</span>
            </div>
            <div className="stat-label">
              Temps de dev: <span>{project.time}</span>
            </div>
            <div className="stat-label">
              Stack: <span>{project.stack}</span>
            </div>
            {project.langues && (
              <div className="stat-label">
                Langues: <span>{project.langues}</span>
              </div>
            )}
          </div>
          {(project.github || project.demo) && (
            <div className="project-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                  GitHub
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  Démo live
                </a>
              )}
            </div>
          )}
        </div>
        {hasMedia && (
          <div className="project-media-wrapper">
            <div
              className="project-media"
              ref={mediaRef}
              onClick={() => images.length > 0 && setLightboxOpen(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ cursor: images.length > 0 ? 'pointer' : 'default' }}
            >
              <div className="media-corner media-corner-tl"></div>
              <div className="media-corner media-corner-tr"></div>
              <div className="media-corner media-corner-bl"></div>
              <div className="media-corner media-corner-br"></div>
              {project.video ? (
                <div className="project-media-visual">
                  <video autoPlay muted loop style={panStyle}>
                    <source src={project.video} type="video/mp4" />
                  </video>
                </div>
              ) : images.length > 0 ? (
                <div className="project-carousel">
                  <div className="carousel-slide">
                    <img src={images[carouselIndex]} alt={`${project.title} - ${carouselIndex + 1}`} style={panStyle} />
                  </div>
                  {images.length > 1 && (
                    <div className="carousel-progress" key={carouselIndex}>
                      <div className="carousel-progress-bar"></div>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
            {images.length > 0 && (
              <div className="carousel-info">
                <span className="carousel-label">IMAGE {carouselIndex + 1}</span>
                <span className="carousel-index">
                  {String(carouselIndex + 1).padStart(2, '0')} <span className="index-sep">···</span> {String(images.length).padStart(2, '0')}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
      {lightboxOpen && images.length > 0 && (
        <div className="project-lightbox" onClick={() => setLightboxOpen(false)}>
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <div className="media-corner media-corner-tl"></div>
            <div className="media-corner media-corner-tr"></div>
            <div className="media-corner media-corner-bl"></div>
            <div className="media-corner media-corner-br"></div>
            <img src={images[carouselIndex]} alt={project.title} />
          </div>
          <button className="lightbox-close" onClick={() => setLightboxOpen(false)}>✕</button>
        </div>
      )}
    </div>
  )
}

export default ProjectPage
