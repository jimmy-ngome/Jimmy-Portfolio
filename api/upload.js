// ============================================
// API ROUTE - UPLOAD CLIENT TOKEN POUR VERCEL BLOB
// Génère un token pour upload direct depuis le navigateur
// Supporte les fichiers lourds (pas de limite serverless)
// ============================================

import { handleUpload } from '@vercel/blob/client'

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-vercel-blob-client-token')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const jsonResponse = await handleUpload({
      body: typeof req.body === 'string' ? JSON.parse(req.body) : req.body,
      request: req,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: [
          'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
          'video/mp4', 'video/webm', 'video/quicktime', 'video/x-msvideo'
        ],
        maximumSizeInBytes: 500 * 1024 * 1024, // 500MB
      }),
      onUploadCompleted: async ({ blob }) => {
        console.log('Upload completed:', blob.url)
      },
    })

    return res.status(200).json(jsonResponse)
  } catch (error) {
    console.error('Error in upload:', error)
    return res.status(500).json({ error: error.message })
  }
}
