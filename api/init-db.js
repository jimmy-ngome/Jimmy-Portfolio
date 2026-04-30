// ============================================
// API ROUTE - INITIALISATION DATABASE
// Crée les tables si elles n'existent pas
// ============================================

import sql from './lib/db.js'

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // Exécuter les commandes SQL du schéma
    // On exécute chaque commande séparément
    
    // 1. Créer la table projects
    await sql`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        project_key VARCHAR(10) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        objectif TEXT,
        learned TEXT,
        difficulty VARCHAR(10),
        time VARCHAR(50),
        stack VARCHAR(255),
        langues VARCHAR(255),
        video_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `

    // 2. Créer la table videos
    await sql`
      CREATE TABLE IF NOT EXISTS videos (
        id SERIAL PRIMARY KEY,
        type VARCHAR(20) NOT NULL CHECK (type IN ('longs', 'courts')),
        title VARCHAR(255) NOT NULL,
        url TEXT,
        thumbnail_url TEXT,
        position INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(type, position)
      )
    `

    // 3. Créer la table settings
    await sql`
      CREATE TABLE IF NOT EXISTS settings (
        key VARCHAR(50) PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `

    // 3b. Ajouter les nouvelles colonnes si elles n'existent pas
    try { await sql`ALTER TABLE projects ADD COLUMN IF NOT EXISTS image_url TEXT` } catch(e) {}
    try { await sql`ALTER TABLE projects ADD COLUMN IF NOT EXISTS github_url TEXT` } catch(e) {}
    try { await sql`ALTER TABLE projects ADD COLUMN IF NOT EXISTS demo_url TEXT` } catch(e) {}

    // 3c. Colonnes description vidéo
    try { await sql`ALTER TABLE videos ADD COLUMN IF NOT EXISTS client VARCHAR(255)` } catch(e) {}
    try { await sql`ALTER TABLE videos ADD COLUMN IF NOT EXISTS context TEXT` } catch(e) {}
    try { await sql`ALTER TABLE videos ADD COLUMN IF NOT EXISTS software VARCHAR(255)` } catch(e) {}
    try { await sql`ALTER TABLE videos ADD COLUMN IF NOT EXISTS delay VARCHAR(100)` } catch(e) {}

    // 4. Créer les index
    try { await sql`CREATE INDEX IF NOT EXISTS idx_videos_type ON videos(type)` } catch(e) {}
    try { await sql`CREATE INDEX IF NOT EXISTS idx_videos_position ON videos(type, position)` } catch(e) {}
    try { await sql`CREATE INDEX IF NOT EXISTS idx_projects_key ON projects(project_key)` } catch(e) {}

    // 5. Insérer les données initiales pour settings
    await sql`
      INSERT INTO settings (key, value) VALUES 
        ('videos_count_longs', '6'),
        ('videos_count_courts', '5'),
        ('about_text', 'About Me')
      ON CONFLICT (key) DO NOTHING
    `

    // 6. Insérer les données initiales pour projects
    await sql`
      INSERT INTO projects (project_key, title, description, objectif, learned, difficulty, time, stack, langues) VALUES
        ('p1', 'Project 01', 'Description détaillée du premier projet. Explique ici le problème que tu as résolu en tant qu''informaticien.', 'Objectif du projet 01.', 'Ce que j''ai appris sur ce projet.', '07', '2 SEMAINES', 'PYTHON / TKINTER', 'PYTHON, TKINTER'),
        ('p2', 'Project 02', 'Analyse de données ou application web. Détaille l''aspect technique et ton rôle.', 'Objectif du projet 02.', 'Ce que j''ai appris sur ce projet.', '09', '1 MOIS', 'REACT / FIREBASE', 'JAVASCRIPT, REACT, FIREBASE'),
        ('p3', 'Project 03', 'Description du troisième projet.', 'Objectif du projet 03.', 'Ce que j''ai appris sur ce projet.', '08', '3 SEMAINES', 'JAVASCRIPT / NODE.JS', 'JAVASCRIPT, NODE.JS'),
        ('p4', 'Project 04', 'Description du quatrième projet.', 'Objectif du projet 04.', 'Ce que j''ai appris sur ce projet.', '06', '1 SEMAINE', 'HTML / CSS / JS', 'HTML, CSS, JAVASCRIPT'),
        ('p5', 'Project 05', 'Description du cinquième projet.', 'Objectif du projet 05.', 'Ce que j''ai appris sur ce projet.', '10', '2 MOIS', 'REACT / TYPESCRIPT', 'TYPESCRIPT, REACT')
      ON CONFLICT (project_key) DO NOTHING
    `

    // 7. Insérer les données initiales pour videos
    await sql`
      INSERT INTO videos (type, title, position) VALUES
        ('longs', 'Vidéo 1', 1),
        ('longs', 'Vidéo 2', 2),
        ('longs', 'Vidéo 3', 3),
        ('longs', 'Vidéo 4', 4),
        ('longs', 'Vidéo 5', 5),
        ('longs', 'Vidéo 6', 6),
        ('courts', 'Vidéo 1', 1),
        ('courts', 'Vidéo 2', 2),
        ('courts', 'Vidéo 3', 3),
        ('courts', 'Vidéo 4', 4),
        ('courts', 'Vidéo 5', 5)
      ON CONFLICT (type, position) DO NOTHING
    `

    return res.status(200).json({ 
      success: true,
      message: 'Base de données initialisée avec succès! Toutes les tables ont été créées.'
    })
  } catch (error) {
    console.error('Error initializing database:', error)
    return res.status(500).json({ 
      error: error.message,
      hint: 'Vérifiez que DATABASE_URL est correctement configuré dans Vercel'
    })
  }
}

