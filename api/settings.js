// ============================================
// API ROUTE - PARAMÈTRES (Settings)
// ============================================

import sql from './lib/db.js'

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  try {
    if (req.method === 'GET') {
      // Récupérer tous les paramètres
      const settings = await sql`
        SELECT key, value FROM settings
      `

      const settingsObj = {}
      settings.forEach(setting => {
        settingsObj[setting.key] = setting.value
      })

      // Formater pour le frontend
      const result = {
        videosCount: {
          longs: parseInt(settingsObj.videos_count_longs || '6'),
          courts: parseInt(settingsObj.videos_count_courts || '5')
        },
        aboutText: settingsObj.about_text || 'About Me'
      }

      return res.status(200).json(result)
    }

    if (req.method === 'PUT') {
      // Parser le body pour Vercel
      let body = {}
      if (typeof req.body === 'string') {
        body = JSON.parse(req.body)
      } else {
        body = req.body || {}
      }
      
      const { videosCount, aboutText } = body

      if (videosCount) {
        if (videosCount.longs !== undefined) {
          await sql`
            UPDATE settings 
            SET value = ${videosCount.longs.toString()}, updated_at = CURRENT_TIMESTAMP
            WHERE key = 'videos_count_longs'
          `
        }
        if (videosCount.courts !== undefined) {
          await sql`
            UPDATE settings 
            SET value = ${videosCount.courts.toString()}, updated_at = CURRENT_TIMESTAMP
            WHERE key = 'videos_count_courts'
          `
        }
      }

      if (aboutText !== undefined) {
        await sql`
          UPDATE settings 
          SET value = ${aboutText}, updated_at = CURRENT_TIMESTAMP
          WHERE key = 'about_text'
        `
      }

      return res.status(200).json({ success: true })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('Error in settings API:', error)
    return res.status(500).json({ error: error.message })
  }
}

