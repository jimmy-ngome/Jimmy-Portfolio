import { useState } from 'react'
import '../styles/AdminPage.css'

function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Mot de passe simple - À changer en production avec un vrai système d'auth
  const ADMIN_PASSWORD = 'admin123'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      onLogin()
      setError('')
    } else {
      setError('Mot de passe incorrect')
    }
  }

  return (
    <div className="admin-login">
      <div className="admin-login-box">
        <h1>Connexion Admin</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrez le mot de passe"
            />
          </div>
          {error && <p className="error">{error}</p>}
          <button type="submit">Se connecter</button>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin

