// ============================================
// API ROUTE - TEST CONNEXION DATABASE
// ============================================

import sql from './lib/db.js'

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // Test simple de connexion
    const result = await sql`SELECT NOW() as current_time, version() as pg_version`
    
    return res.status(200).json({ 
      success: true, 
      message: 'Connexion à Neon réussie!',
      database_time: result[0].current_time,
      postgres_version: result[0].pg_version.split(' ')[0] + ' ' + result[0].pg_version.split(' ')[1]
    })
  } catch (error) {
    console.error('Error testing database connection:', error)
    return res.status(500).json({ 
      success: false, 
      error: error.message,
      details: 'Vérifiez que DATABASE_URL est correctement configuré dans Vercel'
    })
  }
}

