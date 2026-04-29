// ============================================
// API ROUTE - PROJETS
// ============================================

import sql from './lib/db.js'

export default async function handler(req, res) {
  // CORS headers pour permettre les requêtes depuis le frontend
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  try {
    if (req.method === 'GET') {
      // Récupérer tous les projets
      const projects = await sql`
        SELECT * FROM projects ORDER BY project_key
      `
      
      // Transformer en format attendu par le frontend
      const projectsObj = {}
      projects.forEach(project => {
        projectsObj[project.project_key] = {
          id: project.project_key.replace('p', ''),
          title: project.title,
          description: project.description || '',
          objectif: project.objectif || '',
          learned: project.learned || '',
          difficulty: project.difficulty || '',
          time: project.time || '',
          stack: project.stack || '',
          langues: project.langues || '',
          video: project.video_url || null,
          images: (() => {
            try { return JSON.parse(project.image_url) } catch(e) {
              return project.image_url ? [project.image_url] : []
            }
          })(),
          github: project.github_url !== undefined ? (project.github_url || null) : null,
          demo: project.demo_url !== undefined ? (project.demo_url || null) : null
        }
      })

      return res.status(200).json(projectsObj)
    }

    if (req.method === 'PUT') {
      // Parser le body pour Vercel
      let body = {}
      if (typeof req.body === 'string') {
        body = JSON.parse(req.body)
      } else {
        body = req.body || {}
      }
      
      const { projectKey, data } = body

      if (!projectKey) {
        return res.status(400).json({ error: 'projectKey is required' })
      }

      // Mettre à jour le projet - d'abord les champs de base
      await sql`
        UPDATE projects
        SET
          title = ${data.title || null},
          description = ${data.description || null},
          objectif = ${data.objectif || null},
          learned = ${data.learned || null},
          difficulty = ${data.difficulty || null},
          time = ${data.time || null},
          stack = ${data.stack || null},
          langues = ${data.langues || null},
          video_url = ${data.video || null},
          updated_at = CURRENT_TIMESTAMP
        WHERE project_key = ${projectKey}
      `
      // Mettre à jour les nouveaux champs (ignore si colonnes pas encore créées)
      try {
        await sql`
          UPDATE projects SET
            image_url = ${data.images ? JSON.stringify(data.images) : null},
            github_url = ${data.github || null},
            demo_url = ${data.demo || null}
          WHERE project_key = ${projectKey}
        `
      } catch(e) {}

      return res.status(200).json({ success: true })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('Error in projects API:', error)
    return res.status(500).json({ error: error.message })
  }
}

