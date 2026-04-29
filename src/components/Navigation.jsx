import { useState } from 'react'
import '../styles/Navigation.css'

function Navigation({ activePage, onPageChange, onAdminAccess }) {
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen)
  }

  const handlePageChange = (pageId, event) => {
    event.preventDefault()
    onPageChange(pageId)
    if (!event.target.closest('.dropdown-content')) {
      setDropdownOpen(false)
    }
  }

  return (
    <nav>
      <div>
        <div 
          className="logo-dot" 
          onDoubleClick={onAdminAccess}
          title="Double-cliquez pour accéder à l'admin"
        ></div>
        <div className="nav-links">
          <button
            className={`nav-item ${activePage === 'about' ? 'active' : ''}`}
            onClick={(e) => handlePageChange('about', e)}
          >
            À propos
          </button>
          <button
            className={`nav-item ${activePage === 'montage' ? 'active' : ''}`}
            onClick={(e) => handlePageChange('montage', e)}
          >
            Montage Vidéo
          </button>

          {/* SECTION DROPDOWN */}
          <div>
            <button
              className={`nav-item dropdown-btn ${dropdownOpen ? 'open' : ''}`}
              onClick={toggleDropdown}
            >
              Projets Dev
            </button>
            <div className={`dropdown-content ${dropdownOpen ? 'show' : ''}`} id="prog-dropdown">
              <button
                className={activePage === 'p1' ? 'active' : ''}
                onClick={(e) => handlePageChange('p1', e)}
              >
                ClientFlow
              </button>
              <button
                className={activePage === 'p2' ? 'active' : ''}
                onClick={(e) => handlePageChange('p2', e)}
              >
                Equinox
              </button>
              <button
                className={activePage === 'p3' ? 'active' : ''}
                onClick={(e) => handlePageChange('p3', e)}
              >
                GitPulse
              </button>
              <button
                className={activePage === 'p4' ? 'active' : ''}
                onClick={(e) => handlePageChange('p4', e)}
              >
                Vercel Downloader
              </button>
              <button
                className={activePage === 'p5' ? 'active' : ''}
                onClick={(e) => handlePageChange('p5', e)}
              >
                Portfolio
              </button>
            </div>
          </div>

          <button
            className={`nav-item ${activePage === 'contacts' ? 'active' : ''}`}
            onClick={(e) => handlePageChange('contacts', e)}
          >
            Contacts
          </button>
        </div>
      </div>
      <div className="nav-footer"></div>
    </nav>
  )
}

export default Navigation



