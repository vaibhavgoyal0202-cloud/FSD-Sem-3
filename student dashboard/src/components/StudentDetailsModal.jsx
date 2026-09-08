import React from 'react';
import { 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  BookOpen, 
  Calendar, 
  Award, 
  CheckCircle2, 
  User, 
  ShieldCheck, 
  Edit3,
  GraduationCap
} from 'lucide-react';

function getAvatarProps(name = '') {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase() || 'ST';

  const colors = [
    '#6366f1', '#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#f59e0b', '#3b82f6'
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = colors[Math.abs(hash) % colors.length];

  return { initials, color };
}

export default function StudentDetailsModal({ student, isOpen, onClose, onEdit }) {
  if (!isOpen || !student) return null;

  const { initials, color } = getAvatarProps(student.name);
  const gpa = Number(student.gpa) || 0;
  const attendance = Number(student.attendance) || 0;

  const statusClass =
    student.status === 'Active'
      ? 'badge-success'
      : student.status === 'On Leave'
      ? 'badge-warning'
      : 'badge-neutral';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-dialog modal-profile-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Profile Header */}
        <div className="profile-banner">
          <button className="modal-close-btn profile-close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>

          <div className="profile-header-content">
            <div className="profile-large-avatar" style={{ backgroundColor: color }}>
              {initials}
            </div>
            <div className="profile-identity">
              <div className="profile-name-row">
                <h2 className="profile-name">{student.name}</h2>
                <span className={`badge ${statusClass}`}>{student.status || 'Active'}</span>
              </div>
              <div className="profile-tags-row">
                <span className="profile-roll">{student.rollNo}</span>
                <span className="profile-dot">•</span>
                <span className="profile-branch">{student.branch} Department</span>
                <span className="profile-dot">•</span>
                <span className="profile-year">{student.year}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Body */}
        <div className="profile-body">
          {/* Key Metrics Row */}
          <div className="profile-metrics-grid">
            <div className="profile-metric-card">
              <div className="metric-icon-box text-purple">
                <Award size={20} />
              </div>
              <div>
                <span className="metric-label">Cumulative GPA</span>
                <h4 className="metric-val">{gpa.toFixed(2)} <span className="metric-max">/ 10.0</span></h4>
              </div>
            </div>

            <div className="profile-metric-card">
              <div className="metric-icon-box text-emerald">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <span className="metric-label">Attendance</span>
                <h4 className="metric-val">{attendance}%</h4>
              </div>
            </div>

            <div className="profile-metric-card">
              <div className="metric-icon-box text-blue">
                <GraduationCap size={20} />
              </div>
              <div>
                <span className="metric-label">Semester</span>
                <h4 className="metric-val">Sem {student.semester || 1}</h4>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="profile-info-section">
            <h4 className="profile-section-title">
              <BookOpen size={18} />
              <span>Academic Details</span>
            </h4>
            <div className="profile-details-grid">
              <div className="detail-item">
                <span className="detail-label">Enrolled Course</span>
                <span className="detail-value">{student.course || `B.Tech ${student.branch}`}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Department / Branch</span>
                <span className="detail-value">{student.branch}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Batch / Year</span>
                <span className="detail-value">{student.year}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Enrollment Date</span>
                <span className="detail-value">{student.enrollmentDate || 'August 2023'}</span>
              </div>
            </div>
          </div>

          {/* Contact & Personal Information */}
          <div className="profile-info-section">
            <h4 className="profile-section-title">
              <User size={18} />
              <span>Contact & Personal Details</span>
            </h4>
            <div className="profile-details-grid">
              <div className="detail-item">
                <span className="detail-label">Email Address</span>
                <span className="detail-value">
                  <Mail size={14} className="inline-icon" /> {student.email}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone Number</span>
                <span className="detail-value">
                  <Phone size={14} className="inline-icon" /> {student.phone || 'Not provided'}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Age & Gender</span>
                <span className="detail-value">{student.age} yrs • {student.gender || 'Not specified'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Residential Address</span>
                <span className="detail-value">
                  <MapPin size={14} className="inline-icon" /> {student.address || 'Campus Residence / Day Scholar'}
                </span>
              </div>
            </div>
          </div>

          {/* Guardian Information */}
          {(student.guardianName || student.guardianPhone) && (
            <div className="profile-info-section">
              <h4 className="profile-section-title">
                <ShieldCheck size={18} />
                <span>Guardian / Parent Contact</span>
              </h4>
              <div className="profile-details-grid">
                <div className="detail-item">
                  <span className="detail-label">Guardian Name</span>
                  <span className="detail-value">{student.guardianName || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Guardian Phone</span>
                  <span className="detail-value">
                    <Phone size={14} className="inline-icon" /> {student.guardianPhone || 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onEdit(student);
            }}
          >
            <Edit3 size={16} />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
