import { useState, useRef } from 'react'
import { usePortfolio } from '../context/PortfolioContext'
import AdminModal from './AdminModal'
import '../styles/AdminPage.css'

function DropZone({ label, accept, onUpload, uploading, progress }) {
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef(null)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) onUpload(file)
  }

  const handleChange = (e) => {
    const file = e.target.files[0]
    if (file) onUpload(file)
  }

  return (
    <div
      className={`dropzone ${dragOver ? 'dragover' : ''} ${uploading ? 'uploading' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => !uploading && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        style={{ display: 'none' }}
      />
      {uploading ? (
        <div className="dropzone-progress">
          <div className="dropzone-progress-bar" style={{ width: `${progress}%` }} />
          <span>Upload en cours... {progress}%</span>
        </div>
      ) : (
        <>
          <span className="dropzone-icon">↑</span>
          <span className="dropzone-label">{label}</span>
          <span className="dropzone-hint">Glisser-déposer ou cliquer</span>
        </>
      )}
    </div>
  )
}

function AdminPage({ onBack }) {
  const { projects, videos, videosCount, aboutText, updateProject, updateVideo, updateAbout, updateVideosCount, uploadFile } = usePortfolio()
  const [activeTab, setActiveTab] = useState('projects')
  const [editingProject, setEditingProject] = useState(null)
  const [editingVideo, setEditingVideo] = useState(null)
  const [editingAbout, setEditingAbout] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [saving, setSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState(null)

  const handleProjectEdit = (projectKey) => {
    setEditingProject({ key: projectKey, ...projects[projectKey] })
  }

  const handleProjectSave = async () => {
    if (editingProject) {
      setSaving(true)
      setSaveMessage(null)
      const { key, ...data } = editingProject
      const result = await updateProject(key, data)
      if (result?.success) {
        setSaveMessage({ type: 'success', text: 'Projet sauvegardé avec succès!' })
        setTimeout(() => {
          setEditingProject(null)
          setSaveMessage(null)
        }, 1500)
      } else {
        setSaveMessage({ type: 'error', text: result?.error || 'Erreur lors de la sauvegarde' })
      }
      setSaving(false)
    }
  }

  const handleVideoEdit = (type, index) => {
    setEditingVideo({ type, index, ...videos[type][index] })
  }

  const handleVideoSave = async () => {
    if (editingVideo) {
      setSaving(true)
      setSaveMessage(null)
      const { type, index, ...data } = editingVideo
      const result = await updateVideo(type, index, data)
      if (result?.success) {
        setSaveMessage({ type: 'success', text: 'Vidéo sauvegardée avec succès!' })
        setTimeout(() => {
          setEditingVideo(null)
          setSaveMessage(null)
        }, 1500)
      } else {
        // Message d'erreur amélioré
        let errorText = result?.error || 'Erreur lors de la sauvegarde'
        if (result?.code === 'TABLE_NOT_FOUND' || errorText.includes('does not exist')) {
          errorText = 'La base de données n\'est pas initialisée. Cliquez sur "Initialiser la DB" dans le menu Admin.'
        }
        setSaveMessage({ type: 'error', text: errorText })
      }
      setSaving(false)
    }
  }

  const handleFileUpload = async (file, folder, onSuccess) => {
    try {
      setUploading(true)
      setUploadProgress(0)
      // Simuler la progression (le client upload ne donne pas de callback)
      const interval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90))
      }, 300)
      const filename = `${folder}/${Date.now()}-${file.name}`
      const url = await uploadFile(file, filename)
      clearInterval(interval)
      setUploadProgress(100)
      onSuccess(url)
      setTimeout(() => setUploadProgress(0), 500)
    } catch (error) {
      console.error('Error uploading:', error)
      alert('Erreur lors de l\'upload: ' + error.message)
    } finally {
      setUploading(false)
    }
  }

  const handleAboutSave = async () => {
    setSaving(true)
    setSaveMessage(null)
    const result = await updateAbout(aboutText)
    if (result?.success) {
      setSaveMessage({ type: 'success', text: 'Texte À propos sauvegardé avec succès!' })
      setTimeout(() => {
        setEditingAbout(false)
        setSaveMessage(null)
      }, 1500)
    } else {
      setSaveMessage({ type: 'error', text: result?.error || 'Erreur lors de la sauvegarde' })
    }
    setSaving(false)
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1 className="main-title">Panneau Admin</h1>
        <button onClick={onBack} className="admin-back-btn">Retour au site</button>
      </div>

      <div className="admin-tabs">
        <button 
          className={activeTab === 'projects' ? 'active' : ''}
          onClick={() => setActiveTab('projects')}
        >
          Projets
        </button>
        <button 
          className={activeTab === 'videos' ? 'active' : ''}
          onClick={() => setActiveTab('videos')}
        >
          Vidéos
        </button>
        <button 
          className={activeTab === 'about' ? 'active' : ''}
          onClick={() => setActiveTab('about')}
        >
          À propos
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'projects' && (
          <div className="admin-section">
            <h2>Gérer les projets</h2>
            {Object.keys(projects).map((key) => (
              <div key={key} className="admin-item">
                <h3>{projects[key].title}</h3>
                <button onClick={() => handleProjectEdit(key)}>Modifier</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'videos' && (
          <div className="admin-section">
            <h2>Gérer les vidéos</h2>
            
            <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
              <div className="admin-item" style={{ flex: 1, minWidth: '250px', padding: '20px' }}>
                <div>
                  <h3>Formats Longs</h3>
                  <p style={{ fontSize: '12px', color: '#888', marginTop: '5px' }}>
                    Actuellement: {videosCount.longs} vidéos
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={videosCount.longs}
                    onChange={(e) => updateVideosCount('longs', parseInt(e.target.value) || 1)}
                    style={{
                      width: '80px',
                      padding: '8px',
                      background: '#1a1a1a',
                      border: '1px solid #1a1a1a',
                      color: '#fff',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>
              <div className="admin-item" style={{ flex: 1, minWidth: '250px', padding: '20px' }}>
                <div>
                  <h3>Formats Courts</h3>
                  <p style={{ fontSize: '12px', color: '#888', marginTop: '5px' }}>
                    Actuellement: {videosCount.courts} vidéos
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={videosCount.courts}
                    onChange={(e) => updateVideosCount('courts', parseInt(e.target.value) || 1)}
                    style={{
                      width: '80px',
                      padding: '8px',
                      background: '#1a1a1a',
                      border: '1px solid #1a1a1a',
                      color: '#fff',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="video-sections">
              <div>
                <h3>Formats Courts ({videosCount.courts} vidéos)</h3>
                {(!videos.courts || videos.courts.length === 0) ? (
                  <p style={{ color: '#888', fontSize: '12px', marginTop: '10px' }}>
                    Aucune vidéo. Les placeholders seront créés automatiquement.
                  </p>
                ) : (
                  videos.courts.slice(0, videosCount.courts).map((video, index) => (
                    <div key={index} className="admin-item">
                      <span>{video?.title || `Vidéo ${index + 1}`}</span>
                      <button onClick={() => handleVideoEdit('courts', index)}>Modifier</button>
                    </div>
                  ))
                )}
                {/* Afficher les placeholders manquants */}
                {videos.courts && videos.courts.length < videosCount.courts && (
                  Array.from({ length: videosCount.courts - videos.courts.length }, (_, i) => (
                    <div key={`placeholder-${i}`} className="admin-item" style={{ opacity: 0.6 }}>
                      <span>Vidéo {videos.courts.length + i + 1} (placeholder)</span>
                      <button disabled>Créer d'abord dans la DB</button>
                    </div>
                  ))
                )}
              </div>
              <div>
                <h3>Formats Longs ({videosCount.longs} vidéos)</h3>
                {(!videos.longs || videos.longs.length === 0) ? (
                  <p style={{ color: '#888', fontSize: '12px', marginTop: '10px' }}>
                    Aucune vidéo. Les placeholders seront créés automatiquement.
                  </p>
                ) : (
                  videos.longs.slice(0, videosCount.longs).map((video, index) => (
                    <div key={index} className="admin-item">
                      <span>{video?.title || `Vidéo ${index + 1}`}</span>
                      <button onClick={() => handleVideoEdit('longs', index)}>Modifier</button>
                    </div>
                  ))
                )}
                {/* Afficher les placeholders manquants */}
                {videos.longs && videos.longs.length < videosCount.longs && (
                  Array.from({ length: videosCount.longs - videos.longs.length }, (_, i) => (
                    <div key={`placeholder-${i}`} className="admin-item" style={{ opacity: 0.6 }}>
                      <span>Vidéo {videos.longs.length + i + 1} (placeholder)</span>
                      <button disabled>Créer d'abord dans la DB</button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'init' && (
          <div className="admin-section">
            <h2>Initialiser la Base de Données</h2>
            <p style={{ color: '#888', fontSize: '12px', marginBottom: '20px' }}>
              Cette action va créer toutes les tables nécessaires dans votre base de données Neon.
              Assurez-vous que DATABASE_URL est correctement configuré dans Vercel.
            </p>
            <button 
              onClick={async () => {
                setSaving(true)
                setSaveMessage(null)
                try {
                  const response = await fetch('/api/init-db', { method: 'POST' })
                  const result = await response.json()
                  if (result.success) {
                    setSaveMessage({ type: 'success', text: 'Base de données initialisée avec succès! Vous pouvez maintenant utiliser le CMS.' })
                  } else {
                    setSaveMessage({ type: 'error', text: result.error || 'Erreur lors de l\'initialisation' })
                  }
                } catch (error) {
                  setSaveMessage({ type: 'error', text: 'Erreur: ' + error.message })
                }
                setSaving(false)
              }}
              disabled={saving}
              style={{ 
                padding: '10px 20px',
                background: '#1a1a1a',
                border: '1px solid #fff',
                color: '#fff',
                cursor: saving ? 'not-allowed' : 'pointer'
              }}
            >
              {saving ? 'Initialisation...' : 'Initialiser la Base de Données'}
            </button>
            {saveMessage && (
              <div style={{
                padding: '10px',
                marginTop: '15px',
                borderRadius: '4px',
                backgroundColor: saveMessage.type === 'success' ? '#1a5a1a' : '#5a1a1a',
                color: '#fff',
                fontSize: '12px'
              }}>
                {saveMessage.text}
              </div>
            )}
          </div>
        )}

        {activeTab === 'about' && (
          <div className="admin-section">
            <h2>Modifier À propos</h2>
            {saveMessage && (
              <div style={{
                padding: '10px',
                marginBottom: '15px',
                borderRadius: '4px',
                backgroundColor: saveMessage.type === 'success' ? '#1a5a1a' : '#5a1a1a',
                color: '#fff',
                fontSize: '12px'
              }}>
                {saveMessage.text}
              </div>
            )}
            <div className="form-group">
              <label>Texte</label>
              <textarea
                value={aboutText}
                onChange={(e) => updateAbout(e.target.value)}
                rows={10}
                disabled={saving}
              />
            </div>
            <button onClick={handleAboutSave} disabled={saving}>
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        )}
      </div>

      {/* Modal pour modifier un projet */}
      <AdminModal
        isOpen={!!editingProject}
        onClose={() => setEditingProject(null)}
        title={`Modifier ${editingProject?.title || ''}`}
      >
        {editingProject && (
          <>
            <div className="form-group">
              <label>Titre</label>
              <input
                type="text"
                value={editingProject.title}
                onChange={(e) => setEditingProject({...editingProject, title: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={editingProject.description}
                onChange={(e) => setEditingProject({...editingProject, description: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Objectif</label>
              <textarea
                value={editingProject.objectif}
                onChange={(e) => setEditingProject({...editingProject, objectif: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Ce que j'ai appris</label>
              <textarea
                value={editingProject.learned}
                onChange={(e) => setEditingProject({...editingProject, learned: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Difficulté (0-10)</label>
              <input
                type="text"
                value={editingProject.difficulty}
                onChange={(e) => setEditingProject({...editingProject, difficulty: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Temps de dev</label>
              <input
                type="text"
                value={editingProject.time}
                onChange={(e) => setEditingProject({...editingProject, time: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Stack</label>
              <input
                type="text"
                value={editingProject.stack}
                onChange={(e) => setEditingProject({...editingProject, stack: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Langues</label>
              <input
                type="text"
                value={editingProject.langues}
                onChange={(e) => setEditingProject({...editingProject, langues: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Vidéo du projet (optionnel)</label>
              <DropZone
                label="Vidéo motion"
                accept="video/*"
                uploading={uploading}
                progress={uploadProgress}
                onUpload={(file) => handleFileUpload(file, 'project-videos', (url) => setEditingProject({...editingProject, video: url}))}
              />
              {editingProject.video && (
                <div className="upload-preview">
                  <video src={editingProject.video} controls style={{ maxWidth: '100%', maxHeight: '150px' }} />
                  <button className="remove-btn" onClick={() => setEditingProject({...editingProject, video: ''})}>×</button>
                </div>
              )}
              <input
                type="text"
                value={editingProject.video || ''}
                onChange={(e) => setEditingProject({...editingProject, video: e.target.value})}
                placeholder="ou coller une URL"
              />
            </div>
            <div className="form-group">
              <label>Images / Screenshots (carousel)</label>
              <DropZone
                label="Ajouter une image"
                accept="image/*"
                uploading={uploading}
                progress={uploadProgress}
                onUpload={(file) => handleFileUpload(file, 'project-images', (url) => {
                  const current = editingProject.images || []
                  setEditingProject({...editingProject, images: [...current, url]})
                })}
              />
              {editingProject.images && editingProject.images.length > 0 && (
                <div className="images-list">
                  {editingProject.images.map((img, i) => (
                    <div key={i} className="upload-preview">
                      <img src={img} alt={`Image ${i + 1}`} style={{ width: '120px', height: '80px', objectFit: 'cover' }} />
                      <button className="remove-btn" onClick={() => {
                        const updated = editingProject.images.filter((_, idx) => idx !== i)
                        setEditingProject({...editingProject, images: updated})
                      }}>×</button>
                      <span className="image-index">{i + 1}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="form-group">
              <label>URL GitHub (optionnel)</label>
              <input
                type="text"
                value={editingProject.github || ''}
                onChange={(e) => setEditingProject({...editingProject, github: e.target.value})}
                placeholder="https://github.com/..."
              />
            </div>
            <div className="form-group">
              <label>URL Démo live (optionnel)</label>
              <input
                type="text"
                value={editingProject.demo || ''}
                onChange={(e) => setEditingProject({...editingProject, demo: e.target.value})}
                placeholder="https://..."
              />
            </div>
            {saveMessage && (
              <div style={{
                padding: '10px',
                marginBottom: '15px',
                borderRadius: '4px',
                backgroundColor: saveMessage.type === 'success' ? '#1a5a1a' : '#5a1a1a',
                color: '#fff',
                fontSize: '12px'
              }}>
                {saveMessage.text}
              </div>
            )}
            <div className="form-actions">
              <button onClick={handleProjectSave} disabled={saving}>
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button onClick={() => setEditingProject(null)} disabled={saving}>Annuler</button>
            </div>
          </>
        )}
      </AdminModal>

      {/* Modal pour modifier une vidéo */}
      <AdminModal
        isOpen={!!editingVideo}
        onClose={() => setEditingVideo(null)}
        title="Modifier la vidéo"
      >
        {editingVideo && (
          <>
            <div className="form-group">
              <label>Titre</label>
              <input
                type="text"
                value={editingVideo.title}
                onChange={(e) => setEditingVideo({...editingVideo, title: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Vidéo</label>
              <DropZone
                label="Glisser une vidéo ici"
                accept="video/*"
                uploading={uploading}
                progress={uploadProgress}
                onUpload={(file) => handleFileUpload(file, 'videos', (url) => setEditingVideo({...editingVideo, url}))}
              />
              {editingVideo.url && (
                <div className="upload-preview">
                  <video src={editingVideo.url} controls style={{ maxWidth: '100%', maxHeight: '200px' }} />
                  <button className="remove-btn" onClick={() => setEditingVideo({...editingVideo, url: ''})}>×</button>
                </div>
              )}
              <input
                type="text"
                value={editingVideo.url || ''}
                onChange={(e) => setEditingVideo({...editingVideo, url: e.target.value})}
                placeholder="ou coller une URL"
              />
            </div>
            <div className="form-group">
              <label>Client</label>
              <input
                type="text"
                value={editingVideo.client || ''}
                onChange={(e) => setEditingVideo({...editingVideo, client: e.target.value})}
                placeholder="Nom du client"
              />
            </div>
            <div className="form-group">
              <label>Contexte</label>
              <input
                type="text"
                value={editingVideo.context || ''}
                onChange={(e) => setEditingVideo({...editingVideo, context: e.target.value})}
                placeholder="Ex: Clip musical, Publicité..."
              />
            </div>
            <div className="form-group">
              <label>Logiciels</label>
              <input
                type="text"
                value={editingVideo.software || ''}
                onChange={(e) => setEditingVideo({...editingVideo, software: e.target.value})}
                placeholder="Ex: Premiere Pro, After Effects..."
              />
            </div>
            <div className="form-group">
              <label>Délai</label>
              <input
                type="text"
                value={editingVideo.delay || ''}
                onChange={(e) => setEditingVideo({...editingVideo, delay: e.target.value})}
                placeholder="Ex: 3 jours, 1 semaine..."
              />
            </div>
            <div className="form-group">
              <label>Thumbnail</label>
              <DropZone
                label="Glisser une image ici"
                accept="image/*,video/*"
                uploading={uploading}
                progress={uploadProgress}
                onUpload={(file) => handleFileUpload(file, 'thumbnails', (url) => setEditingVideo({...editingVideo, thumbnail: url}))}
              />
              {editingVideo.thumbnail && (
                <div className="upload-preview">
                  {editingVideo.thumbnail.match(/\.(mp4|webm|ogg)$/i) ? (
                    <video src={editingVideo.thumbnail} style={{ maxWidth: '100%', maxHeight: '150px' }} />
                  ) : (
                    <img src={editingVideo.thumbnail} alt="Thumbnail" style={{ maxWidth: '100%', maxHeight: '150px', objectFit: 'cover' }} />
                  )}
                  <button className="remove-btn" onClick={() => setEditingVideo({...editingVideo, thumbnail: ''})}>×</button>
                </div>
              )}
              <input
                type="text"
                value={editingVideo.thumbnail || ''}
                onChange={(e) => setEditingVideo({...editingVideo, thumbnail: e.target.value})}
                placeholder="ou coller une URL"
              />
            </div>
            {saveMessage && (
              <div style={{
                padding: '10px',
                marginBottom: '15px',
                borderRadius: '4px',
                backgroundColor: saveMessage.type === 'success' ? '#1a5a1a' : '#5a1a1a',
                color: '#fff',
                fontSize: '12px'
              }}>
                {saveMessage.text}
              </div>
            )}
            <div className="form-actions">
              <button onClick={handleVideoSave} disabled={saving}>
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button onClick={() => setEditingVideo(null)} disabled={saving}>Annuler</button>
            </div>
          </>
        )}
      </AdminModal>
    </div>
  )
}

export default AdminPage
