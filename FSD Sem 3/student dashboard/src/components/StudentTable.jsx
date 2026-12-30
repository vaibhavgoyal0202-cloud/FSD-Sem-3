import React from 'react';
import { Eye, Edit3, Trash2, UserX, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';

const BRANCH_BADGES = {
  CSE: 'branch-cse',
  AIML: 'branch-aiml',
  DS: 'branch-ds',
  ECE: 'branch-ece',
  ELCE: 'branch-elce',
};

// Generates consistent initials and avatar background color based on name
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

export default function StudentTable({
  students = [],
  loading,
  onView,
  onEdit,
  onDelete,
  pagination = { page: 1, totalPages: 1, limit: 10, total: 0 },
  onPageChange,
}) {
  if (loading) {
    return (
      <div className="table-card">
        <div className="table-loading-container">
          <div className="spinner"></div>
          <p>Loading student records...</p>
        </div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="table-card">
        <div className="empty-state-container">
          <div className="empty-state-icon">
            <UserX size={44} />
          </div>
          <h3>No students found</h3>
          <p>Try adjusting your search query, department, or filter criteria.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-card">
      <div className="table-responsive">
        <table className="student-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll Number</th>
              <th>Branch</th>
              <th>Year / Sem</th>
              <th>GPA</th>
              <th>Attendance</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const { initials, color } = getAvatarProps(student.name);
              const branchClass = BRANCH_BADGES[student.branch] || 'branch-default';
              const statusClass =
                student.status === 'Active'
                  ? 'badge-success'
                  : student.status === 'On Leave'
                  ? 'badge-warning'
                  : 'badge-neutral';

              const gpa = Number(student.gpa) || 0;
              const attendance = Number(student.attendance) || 0;

              return (
                <tr key={student.id} className="student-row">
                  {/* Student Name & Avatar */}
                  <td>
                    <div className="student-profile-cell">
                      <div
                        className="student-avatar"
                        style={{ backgroundColor: color }}
                        title={student.name}
                      >
                        {initials}
                      </div>
                      <div className="student-info-col">
                        <span className="student-name-text" onClick={() => onView(student)}>
                          {student.name}
                        </span>
                        <span className="student-email-text">{student.email}</span>
                      </div>
                    </div>
                  </td>

                  {/* Roll No */}
                  <td>
                    <code className="roll-badge">{student.rollNo}</code>
                  </td>

                  {/* Branch */}
                  <td>
                    <span className={`branch-pill ${branchClass}`}>
                      {student.branch}
                    </span>
                  </td>

                  {/* Year / Sem */}
                  <td>
                    <div className="year-sem-cell">
                      <span className="year-text">{student.year}</span>
                      <span className="sem-text">Sem {student.semester || 1}</span>
                    </div>
                  </td>

                  {/* GPA */}
                  <td>
                    <div className="gpa-cell">
                      <span className={`gpa-badge ${gpa >= 9.0 ? 'gpa-top' : gpa >= 7.5 ? 'gpa-good' : 'gpa-avg'}`}>
                        {gpa.toFixed(2)}
                      </span>
                    </div>
                  </td>

                  {/* Attendance */}
                  <td>
                    <div className="attendance-cell">
                      <div className="attendance-info">
                        <span className="attendance-pct">{attendance}%</span>
                      </div>
                      <div className="attendance-bar-track">
                        <div
                          className="attendance-bar-fill"
                          style={{
                            width: `${Math.min(attendance, 100)}%`,
                            backgroundColor: attendance >= 85 ? '#10b981' : attendance >= 75 ? '#f59e0b' : '#ef4444',
                          }}
                        ></div>
                      </div>
                    </div>
                  </td>

                  {/* Status */}
                  <td>
                    <span className={`badge ${statusClass}`}>
                      {student.status || 'Active'}
                    </span>
                  </td>

                  {/* Action Buttons */}
                  <td className="text-right">
                    <div className="table-actions">
                      <button
                        className="btn-action btn-view"
                        onClick={() => onView(student)}
                        title="View Full Profile"
                        aria-label="View profile"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="btn-action btn-edit"
                        onClick={() => onEdit(student)}
                        title="Edit Student"
                        aria-label="Edit student"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        className="btn-action btn-delete"
                        onClick={() => onDelete(student)}
                        title="Delete Student"
                        aria-label="Delete student"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="table-pagination-footer">
        <span className="pagination-count-text">
          Showing <strong>{students.length}</strong> of <strong>{pagination.total || students.length}</strong> students
        </span>

        {pagination.totalPages > 1 && (
          <div className="pagination-buttons">
            <button
              className="btn-page"
              disabled={pagination.page <= 1}
              onClick={() => onPageChange(pagination.page - 1)}
            >
              <ChevronLeft size={16} />
              <span>Prev</span>
            </button>
            <span className="pagination-current-page">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <button
              className="btn-page"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => onPageChange(pagination.page + 1)}
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
