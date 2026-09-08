import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="toast-icon toast-success" size={20} />,
    error: <AlertCircle className="toast-icon toast-error" size={20} />,
    info: <Info className="toast-icon toast-info" size={20} />,
  };

  return (
    <div className={`toast-container toast-${toast.type || 'info'}`}>
      <div className="toast-content">
        {icons[toast.type] || icons.info}
        <div className="toast-message">
          <p className="toast-title">{toast.title || (toast.type === 'error' ? 'Error' : 'Notification')}</p>
          {toast.message && <p className="toast-desc">{toast.message}</p>}
        </div>
      </div>
      <button className="toast-close" onClick={onClose} aria-label="Close notification">
        <X size={16} />
      </button>
    </div>
  );
}
