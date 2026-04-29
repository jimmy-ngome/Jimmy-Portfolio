import { useState } from 'react'
import './styles/App.css'
import Navigation from './components/Navigation'
import ProjectPage from './components/ProjectPage'
import MontagePage from './components/MontagePage'
import ContactPage from './components/ContactPage'
import AdminLogin from './components/AdminLogin'
import AdminPage from './components/AdminPage'
import { usePortfolio } from './context/PortfolioContext'

function App() {
  const [activePage, setActivePage] = useState('montage')
  const [isAdmin, setIsAdmin] = useState(false)
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const { projects, aboutText } = usePortfolio()

  const handlePageChange = (pageId) => {
    setActivePage(pageId)
  }

  const handleAdminAccess = () => {
    setShowAdminLogin(true)
  }

  const handleAdminLogin = () => {
    setIsAdmin(true)
    setShowAdminLogin(false)
    setActivePage('admin')
  }

  const handleAdminBack = () => {
    setIsAdmin(false)
    setActivePage('montage')
  }

  if (showAdminLogin) {
    return <AdminLogin onLogin={handleAdminLogin} />
  }

  if (isAdmin) {
    return <AdminPage onBack={handleAdminBack} />
  }

  return (
    <div className="app-container">
      <Navigation 
        activePage={activePage} 
        onPageChange={handlePageChange}
        onAdminAccess={handleAdminAccess}
      />

      <main>
        {/* PAGE MONTAGE */}
        <section
          id="page-montage"
          className={`page ${activePage === 'montage' ? 'active' : ''}`}
        >
          <MontagePage />
        </section>

        {/* PAGES PROJETS (1 à 5) */}
        {Object.keys(projects).map((projectKey) => (
          <section
            key={projectKey}
            id={`page-${projectKey}`}
            className={`page ${activePage === projectKey ? 'active' : ''}`}
          >
            <ProjectPage project={projects[projectKey]} />
          </section>
        ))}

        {/* PAGE ABOUT */}
        <section
          id="page-about"
          className={`page ${activePage === 'about' ? 'active' : ''}`}
        >
          <h1 className="main-title">{aboutText}</h1>
        </section>

        {/* PAGE CONTACTS */}
        <section
          id="page-contacts"
          className={`page ${activePage === 'contacts' ? 'active' : ''}`}
        >
          <ContactPage />
        </section>
      </main>
    </div>
  )
}

export default App
