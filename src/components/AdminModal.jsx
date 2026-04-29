import '../styles/AdminModal.css'

function AdminModal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h3>{title}</h3>
          <button className="admin-modal-close" onClick={onClose}>×</button>
        </div>
        <div className="admin-modal-content">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AdminModal

