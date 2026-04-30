// ============================================
// API ROUTE - VIDÉOS
// ============================================

import sql from './lib/db.js'

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  try {
    if (req.method === 'GET') {
      // Récupérer toutes les vidéos
      const videos = await sql`
        SELECT * FROM videos ORDER BY type, position
      `

      // Transformer en format attendu par le frontend
      const videosObj = {
        courts: [],
        longs: []
      }

      videos.forEach(video => {
        videosObj[video.type].push({
          id: video.id,
          title: video.title,
          url: video.url || null,
          thumbnail: video.thumbnail_url || null,
          client: video.client || null,
          context: video.context || null,
          software: video.software || null,
          delay: video.delay || null
        })
      })

      return res.status(200).json(videosObj)
    }

    if (req.method === 'PUT') {
      // Parser le body pour Vercel
      let body = {}
      if (typeof req.body === 'string') {
        body = JSON.parse(req.body)
      } else {
        body = req.body || {}
      }
      
      const { type, index, data } = body

      if (!type || index === undefined) {
        return res.status(400).json({ error: 'type and index are required' })
      }

      // Trouver la vidéo par type et position
      const position = index + 1 // index 0-based, position 1-based

      await sql`
        UPDATE videos
        SET
          title = ${data.title || null},
          url = ${data.url || null},
          thumbnail_url = ${data.thumbnail || null},
          client = ${data.client || null},
          context = ${data.context || null},
          software = ${data.software || null},
          delay = ${data.delay || null},
          updated_at = CURRENT_TIMESTAMP
        WHERE type = ${type} AND position = ${position}
      `

      return res.status(200).json({ success: true })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('Error in videos API:', error)
    
    // Message d'erreur plus clair si la table n'existe pas
    if (error.message && error.message.includes('does not exist')) {
      return res.status(500).json({ 
        error: 'La table "videos" n\'existe pas dans la base de données. Veuillez exécuter le schéma SQL dans Neon (fichier database/schema.sql)',
        code: 'TABLE_NOT_FOUND',
        details: error.message
      })
    }
    
    return res.status(500).json({ error: error.message })
  }
}

