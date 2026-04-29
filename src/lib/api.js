// ============================================
// CLIENT API - Fonctions pour appeler les API routes
// ============================================

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

// Fonction helper pour les requêtes
async function fetchAPI(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }))
    throw new Error(error.error || `HTTP error! status: ${response.status}`)
  }

  return response.json()
}

// ============================================
// PROJETS
// ============================================

export async function getProjects() {
  return fetchAPI('/projects')
}

export async function updateProject(projectKey, data) {
  return fetchAPI('/projects', {
    method: 'PUT',
    body: JSON.stringify({ projectKey, data })
  })
}

// ============================================
// VIDÉOS
// ============================================

export async function getVideos() {
  return fetchAPI('/videos')
}

export async function updateVideo(type, index, data) {
  try {
    const result = await fetchAPI('/videos', {
      method: 'PUT',
      body: JSON.stringify({ type, index, data })
    })
    return { success: true, ...result }
  } catch (error) {
    // Extraire le code d'erreur si présent
    const errorResponse = error.message
    return { 
      success: false, 
      error: errorResponse,
      code: errorResponse.includes('does not exist') ? 'TABLE_NOT_FOUND' : undefined
    }
  }
}

// ============================================
// SETTINGS
// ============================================

export async function getSettings() {
  return fetchAPI('/settings')
}

export async function updateSettings({ videosCount, aboutText }) {
  return fetchAPI('/settings', {
    method: 'PUT',
    body: JSON.stringify({ videosCount, aboutText })
  })
}

// ============================================
// UPLOAD - Client upload direct vers Vercel Blob
// Supporte les fichiers lourds (jusqu'à 500MB)
// ============================================

export async function uploadFile(file, filename) {
  const { upload } = await import('@vercel/blob/client')

  const blob = await upload(filename || file.name, file, {
    access: 'public',
    handleUploadUrl: `${API_BASE_URL}/upload`,
  })

  return blob.url
}

