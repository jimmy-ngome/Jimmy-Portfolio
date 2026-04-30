import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'
import '../styles/MontagePage.css'

function MontagePage() {
  const { videos, videosCount, loading } = usePortfolio()
  const [activeFilter, setActiveFilter] = useState('longs')
  const [activeIndex, setActiveIndex] = useState(0)

  const getDisplayedVideos = () => {
    if (loading) {
      const count = activeFilter === 'longs' ? videosCount.longs : videosCount.courts
      return Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        title: `Vidéo ${i + 1}`,
        url: null,
        thumbnail: null
      }))
    }

    const videoList = activeFilter === 'longs' ? videos.longs : videos.courts
    const count = activeFilter === 'longs' ? videosCount.longs : videosCount.courts

    if (!videoList || videoList.length === 0) {
      return Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        title: `Vidéo ${i + 1}`,
        url: null,
        thumbnail: null
      }))
    }

    if (videoList.length < count) {
      const missing = count - videoList.length
      const placeholders = Array.from({ length: missing }, (_, i) => ({
        id: videoList.length + i + 1,
        title: `Vidéo ${videoList.length + i + 1}`,
        url: null,
        thumbnail: null
      }))
      return [...videoList, ...placeholders]
    }

    return videoList.slice(0, count)
  }

  const displayedVideos = getDisplayedVideos()
  const currentVideo = displayedVideos[activeIndex] || displayedVideos[0]

  const handleFilterChange = (filter) => {
    setActiveFilter(filter)
    setActiveIndex(0)
  }

  const handleThumbnailClick = (index) => {
    setActiveIndex(index)
  }

  const handleMainClick = () => {
    if (currentVideo?.url) {
      window.open(currentVideo.url, '_blank')
    }
  }

  const renderThumbnail = (item) => {
    if (item.thumbnail) {
      return item.thumbnail.match(/\.(mp4|webm|ogg)$/i)
        ? <video src={item.thumbnail} autoPlay muted loop playsInline />
        : <img src={item.thumbnail} alt={item.title} />
    }
    if (item.url) {
      return <video src={item.url} autoPlay muted loop playsInline />
    }
    return <span className="thumb-placeholder">à venir...</span>
  }

  const renderMainVisual = () => {
    if (currentVideo?.thumbnail) {
      return currentVideo.thumbnail.match(/\.(mp4|webm|ogg)$/i)
        ? <video src={currentVideo.thumbnail} autoPlay muted loop playsInline />
        : <img src={currentVideo.thumbnail} alt={currentVideo.title} />
    }
    if (currentVideo?.url) {
      return <video src={currentVideo.url} autoPlay muted loop playsInline />
    }
    return <div className="main-placeholder">à venir...</div>
  }

  const padNumber = (n) => String(n).padStart(2, '0')

  return (
    <>
      <h1 className="main-title">Mes Créations</h1>
      <div className={`montage-layout ${activeFilter === 'courts' ? 'mode-courts' : ''}`}>
        <div className="montage-sidebar">
          <div className="montage-categories">
            <button
              className={`montage-cat ${activeFilter === 'longs' ? 'active' : ''}`}
              onClick={() => handleFilterChange('longs')}
            >
              Formats Longs <span>({videosCount.longs})</span>
            </button>
            <button
              className={`montage-cat ${activeFilter === 'courts' ? 'active' : ''}`}
              onClick={() => handleFilterChange('courts')}
            >
              Formats Courts <span>({videosCount.courts})</span>
            </button>
          </div>

          <div className="montage-description">
            <div className="desc-item">
              <span className="desc-label">Client</span>
              <span className="desc-value">{currentVideo?.client || '—'}</span>
            </div>
            <div className="desc-item">
              <span className="desc-label">Contexte</span>
              <span className="desc-value">{currentVideo?.context || '—'}</span>
            </div>
            <div className="desc-item">
              <span className="desc-label">Logiciels</span>
              <span className="desc-value">{currentVideo?.software || '—'}</span>
            </div>
            <div className="desc-item">
              <span className="desc-label">Délai</span>
              <span className="desc-value">{currentVideo?.delay || '—'}</span>
            </div>
          </div>
        </div>

        <div className="montage-main" onClick={handleMainClick}>
          <div className="montage-main-frame">
            <span className="corner corner-tl" />
            <span className="corner corner-tr" />
            <span className="corner corner-bl" />
            <span className="corner corner-br" />
            <div className="montage-main-visual">
              {renderMainVisual()}
            </div>
          </div>
          <div className="montage-main-info">
            <span className="montage-title">{currentVideo?.title}</span>
            <span className="montage-counter">
              {padNumber(activeIndex + 1)} <span className="counter-sep">···</span> {padNumber(displayedVideos.length)}
            </span>
          </div>
        </div>

        <div className="montage-strip">
          {displayedVideos.map((item, index) => (
            <div
              key={`${activeFilter}-${item.id}`}
              className={`strip-thumb ${index === activeIndex ? 'active' : ''}`}
              onClick={() => handleThumbnailClick(index)}
            >
              {renderThumbnail(item)}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default MontagePage
