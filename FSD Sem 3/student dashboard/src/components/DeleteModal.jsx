import React from 'react';
import { AlertTriangle, X, Trash2 } from 'lucide-react';

export default function DeleteModal({ isOpen, student, onClose, onConfirm, deleting }) {
  if (!isOpen || !student) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-dialog modal-delete-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="delete-dialog-content">
          <div className="delete-warning-icon">
            <AlertTriangle size={32} />
          </div>
          <h3 className="delete-title">Delete Student Record?</h3>
          <p className="delete-message">
            Are you sure you want to delete <strong>{student.name}</strong> (<code>{student.rollNo}</code>)? This action will remove their profile and records from the database.
          </p>

          <div className="delete-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={deleting}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={onConfirm}
              disabled={deleting}
            >
              <Trash2 size={16} />
              <span>{deleting ? 'Deleting...' : 'Yes, Delete'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
