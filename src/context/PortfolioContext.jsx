import { createContext, useContext, useState, useEffect } from 'react'
import * as api from '../lib/api'

const PortfolioContext = createContext()

export function PortfolioProvider({ children }) {
  const [projects, setProjects] = useState({})
  const [videosCount, setVideosCount] = useState({ longs: 6, courts: 5 })
  const [videos, setVideos] = useState({ courts: [], longs: [] })
  const [aboutText, setAboutText] = useState("Je m'appelle Jimmy, étudiant en 3e année à EPITA. Passionné par le développement web et la data, je construis des applications full-stack avec React, Python et PostgreSQL. En parallèle, je fais du montage vidéo — formats courts et longs. Actuellement à la recherche d'un stage en informatique pour mettre mes compétences en pratique.")
  const [loading, setLoading] = useState(true)

  // Charger les données au démarrage
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [projectsData, videosData, settingsData] = await Promise.all([
        api.getProjects(),
        api.getVideos(),
        api.getSettings()
      ])

      setProjects(projectsData || {})
      
      // S'assurer que les vidéos ont toujours le bon format
      const defaultVideos = {
        courts: Array.from({ length: 5 }, (_, i) => ({
          id: i + 1,
          title: `Vidéo ${i + 1}`,
          url: null,
          thumbnail: null
        })),
        longs: Array.from({ length: 6 }, (_, i) => ({
          id: i + 1,
          title: `Vidéo ${i + 1}`,
          url: null,
          thumbnail: null
        }))
      }

      // Fusionner les données de l'API avec les placeholders par défaut
      if (videosData && (videosData.courts || videosData.longs)) {
        const mergedVideos = {
          courts: videosData.courts && videosData.courts.length > 0 
            ? videosData.courts 
            : defaultVideos.courts,
          longs: videosData.longs && videosData.longs.length > 0 
            ? videosData.longs 
            : defaultVideos.longs
        }
        setVideos(mergedVideos)
      } else {
        setVideos(defaultVideos)
      }

      setVideosCount(settingsData?.videosCount || { longs: 6, courts: 5 })
      setAboutText(settingsData?.aboutText || "Je m'appelle Jimmy, étudiant en 3e année à EPITA. Passionné par le développement web et la data, je construis des applications full-stack avec React, Python et PostgreSQL. En parallèle, je fais du montage vidéo — formats courts et longs. Actuellement à la recherche d'un stage en informatique pour mettre mes compétences en pratique.")
    } catch (error) {
      console.error('Error loading data:', error)
      // En cas d'erreur, utiliser les données par défaut
      setProjects({
        p1: {
          id: '01',
          title: 'ClientFlow',
          description: 'Application CRM avec pipeline visuel type kanban pour gérer des clients, projets et interactions commerciales. Interface moderne avec drag-and-drop, vue planning, suivi d\'appels et gestion d\'équipe.',
          objectif: 'Créer un outil CRM complet et intuitif pour gérer tout le cycle de vie client, du premier contact à la signature.',
          learned: 'Architecture full-stack avec serverless functions, gestion d\'état complexe en React, design de schéma de base de données relationnelle, et déploiement continu sur Vercel.',
          difficulty: '8',
          time: '3 semaines',
          stack: 'React 19, Vite, Vercel Serverless, Neon PostgreSQL, Drizzle ORM',
          langues: 'JavaScript',
          video: null,
          images: [],
          github: null,
          demo: null
        },
        p2: {
          id: '02',
          title: 'Equinox',
          description: 'Tracker d\'habitudes et d\'entraînements avec un design brutalist/terminal. Suivi quotidien des habitudes avec streaks, journal d\'entraînement détaillé, calendrier visuel et progression calisthenics.',
          objectif: 'Construire une app multi-utilisateur avec authentification JWT, panneau admin et design system cohérent.',
          learned: 'Implémentation d\'un système d\'authentification complet (JWT + bcrypt), gestion multi-utilisateur, design system monochrome/brutalist, et architecture API REST sécurisée.',
          difficulty: '7',
          time: '2 semaines',
          stack: 'React 19, Vite, Vercel Serverless, Neon PostgreSQL, JWT (jose), bcrypt',
          langues: 'JavaScript',
          video: null,
          images: [],
          github: null,
          demo: null
        },
        p3: {
          id: '03',
          title: 'GitPulse',
          description: 'Outil CLI Python qui analyse n\'importe quel profil GitHub via l\'API. Génère des statistiques sur les langages, l\'activité, les repos populaires, et produit des graphiques et un rapport HTML interactif.',
          objectif: 'Créer un outil data qui exploite une API REST, manipule des données avec pandas et génère des visualisations automatiques.',
          learned: 'Consommation d\'API REST avec pagination, manipulation de données avec pandas, génération de graphiques avec matplotlib, et création de rapports HTML templating.',
          difficulty: '5',
          time: '1 semaine',
          stack: 'Python, matplotlib, pandas, GitHub API',
          langues: 'Python',
          video: null,
          images: [],
          github: null,
          demo: null
        },
        p4: {
          id: '04',
          title: 'Vercel Downloader',
          description: 'Application desktop GUI pour télécharger le code source de déploiements Vercel. Interface moderne avec CustomTkinter, gestion de token API, sélection de projet/déploiement et téléchargement avec barre de progression.',
          objectif: 'Développer un outil desktop utilitaire avec une interface graphique moderne et une gestion propre du multithreading.',
          learned: 'Développement GUI avec CustomTkinter, multithreading en Python pour ne pas bloquer l\'UI, consommation de l\'API Vercel avec pagination, et gestion de fichiers récursive.',
          difficulty: '6',
          time: '1 semaine',
          stack: 'Python, CustomTkinter, Vercel API',
          langues: 'Python',
          video: null,
          images: [],
          github: null,
          demo: null
        },
        p5: {
          id: '05',
          title: 'Jimmy Portfolio',
          description: 'Ce portfolio lui-même ! Site personnel avec CMS intégré, admin panel pour gérer les projets et vidéos, upload de fichiers via Vercel Blob, et formulaire de contact avec options de commande vidéo.',
          objectif: 'Créer un portfolio dynamique et administrable, combinant mes compétences en développement web et montage vidéo.',
          learned: 'Création d\'un CMS custom avec React, intégration de Tailwind CSS avec du CSS vanilla, système d\'upload avec Vercel Blob, et architecture context/provider pour la gestion d\'état globale.',
          difficulty: '6',
          time: '2 semaines',
          stack: 'React 18, Vite, Tailwind CSS, Vercel Serverless, Neon PostgreSQL, Vercel Blob',
          langues: 'JavaScript, TypeScript',
          video: null
        }
      })
      
      // Vidéos par défaut
      setVideos({
        courts: Array.from({ length: 5 }, (_, i) => ({
          id: i + 1,
          title: `Vidéo ${i + 1}`,
          url: null,
          thumbnail: null
        })),
        longs: Array.from({ length: 6 }, (_, i) => ({
          id: i + 1,
          title: `Vidéo ${i + 1}`,
          url: null,
          thumbnail: null
        }))
      })
    } finally {
      setLoading(false)
    }
  }

  const updateProject = async (projectKey, data) => {
    // Mise à jour optimiste
    setProjects(prev => ({
      ...prev,
      [projectKey]: { ...prev[projectKey], ...data }
    }))

    try {
      await api.updateProject(projectKey, data)
      // Recharger les données pour garantir la synchronisation
      await loadData()
      return { success: true }
    } catch (error) {
      console.error('Error updating project:', error)
      // Recharger les données en cas d'erreur
      await loadData()
      return { success: false, error: error.message }
    }
  }

  const updateVideo = async (type, index, data) => {
    // Mise à jour optimiste
    setVideos(prev => ({
      ...prev,
      [type]: prev[type].map((video, i) => 
        i === index ? { ...video, ...data } : video
      )
    }))

    try {
      await api.updateVideo(type, index, data)
      // Recharger les données pour garantir la synchronisation
      await loadData()
      return { success: true }
    } catch (error) {
      console.error('Error updating video:', error)
      // Recharger les données en cas d'erreur
      await loadData()
      return { success: false, error: error.message }
    }
  }

  const updateAbout = async (text) => {
    // Mise à jour optimiste
    setAboutText(text)

    try {
      await api.updateSettings({ aboutText: text })
      // Recharger les données pour garantir la synchronisation
      await loadData()
      return { success: true }
    } catch (error) {
      console.error('Error updating about:', error)
      await loadData()
      return { success: false, error: error.message }
    }
  }

  const updateVideosCount = async (type, count) => {
    const newCount = { ...videosCount, [type]: count }
    
    // Mise à jour optimiste
    setVideosCount(newCount)
    
    // Ajuster le tableau de vidéos si nécessaire
    setVideos(prev => {
      const currentVideos = prev[type]
      if (count > currentVideos.length) {
        // Ajouter des vidéos
        const newVideos = Array.from({ length: count - currentVideos.length }, (_, i) => ({
          id: currentVideos.length + i + 1,
          title: `Vidéo ${currentVideos.length + i + 1}`,
          url: null,
          thumbnail: null
        }))
        return {
          ...prev,
          [type]: [...currentVideos, ...newVideos]
        }
      } else if (count < currentVideos.length) {
        // Retirer des vidéos
        return {
          ...prev,
          [type]: currentVideos.slice(0, count)
        }
      }
      return prev
    })

    try {
      await api.updateSettings({ videosCount: newCount })
      // Recharger les données pour garantir la synchronisation
      await loadData()
      return { success: true }
    } catch (error) {
      console.error('Error updating videos count:', error)
      await loadData()
      return { success: false, error: error.message }
    }
  }

  return (
    <PortfolioContext.Provider value={{
      projects,
      videos,
      videosCount,
      aboutText,
      loading,
      updateProject,
      updateVideo,
      updateAbout,
      updateVideosCount,
      uploadFile: api.uploadFile
    }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  return useContext(PortfolioContext)
}

