import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header.jsx';
import StatsCards from './components/StatsCards.jsx';
import AnalyticsCharts from './components/AnalyticsCharts.jsx';
import StudentFilters from './components/StudentFilters.jsx';
import StudentTable from './components/StudentTable.jsx';
import StudentModal from './components/StudentModal.jsx';
import StudentDetailsModal from './components/StudentDetailsModal.jsx';
import DeleteModal from './components/DeleteModal.jsx';
import Toast from './components/Toast.jsx';
import { studentService } from './services/studentService.js';
import { Plus, RefreshCw, Sparkles, Database } from 'lucide-react';
import './App.css';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('edumetrics_theme') || 'dark';
  });

  // Navigation tab: 'dashboard' | 'students' | 'analytics'
  const [activeTab, setActiveTab] = useState('dashboard');

  // Data states
  const [students, setStudents] = useState([]);
  const [allStudentsUnpaginated, setAllStudentsUnpaginated] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);

  // Filters and pagination state
  const [filters, setFilters] = useState({
    search: '',
    branch: 'all',
    year: 'all',
    status: 'all',
    sortBy: 'name',
    sortOrder: 'asc',
  });

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 8,
    total: 0,
    totalPages: 1,
  });

  // Modal states
  const [studentModal, setStudentModal] = useState({ isOpen: false, data: null });
  const [detailsModal, setDetailsModal] = useState({ isOpen: false, student: null });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, student: null, deleting: false });

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => {
      setToast((current) => (current && current.title === title ? null : current));
    }, 4500);
  };

  // Sync theme with DOM and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('edumetrics_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Load Overview Stats
  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const res = await studentService.getStats();
      if (res.success) {
        setStats(res.data);
      }
    } catch (err) {
      console.error('Failed to load stats:', err);
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Load Students with filters & pagination
  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await studentService.getStudents({
        ...filters,
        page: pagination.page,
        limit: pagination.limit,
      });

      if (res.success) {
        setStudents(res.data);
        if (res.pagination) {
          setPagination((prev) => ({
            ...prev,
            total: res.pagination.total,
            totalPages: res.pagination.totalPages,
          }));
        } else {
          setPagination((prev) => ({
            ...prev,
            total: res.total || res.data.length,
            totalPages: 1,
          }));
        }
      }
    } catch (err) {
      showToast('error', 'Error loading students', err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.page, pagination.limit]);

  // Load all unpaginated students for global analytics charts
  const loadAllStudentsForAnalytics = useCallback(async () => {
    try {
      const res = await studentService.getStudents();
      if (res.success) {
        setAllStudentsUnpaginated(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch full student dataset:', err);
    }
  }, []);

  // Fetch initial data
  useEffect(() => {
    loadStats();
    loadAllStudentsForAnalytics();
  }, [loadStats, loadAllStudentsForAnalytics]);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  // Reset filters
  const handleResetFilters = () => {
    setFilters({
      search: '',
      branch: 'all',
      year: 'all',
      status: 'all',
      sortBy: 'name',
      sortOrder: 'asc',
    });
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  // Create / Update Student Submission
  const handleStudentSubmit = async (formData) => {
    if (studentModal.data && studentModal.data.id) {
      // Update
      const res = await studentService.updateStudent(studentModal.data.id, formData);
      showToast('success', 'Student Updated', `${formData.name}'s profile was successfully updated.`);
    } else {
      // Create
      const res = await studentService.createStudent(formData);
      showToast('success', 'Student Enrolled', `${formData.name} has been enrolled successfully.`);
    }
    loadStudents();
    loadStats();
    loadAllStudentsForAnalytics();
  };

  // Delete Student Confirmation
  const handleDeleteConfirm = async () => {
    if (!deleteModal.student) return;
    setDeleteModal((prev) => ({ ...prev, deleting: true }));
    try {
      await studentService.deleteStudent(deleteModal.student.id);
      showToast('success', 'Student Deleted', `Record for ${deleteModal.student.name} was removed.`);
      setDeleteModal({ isOpen: false, student: null, deleting: false });
      loadStudents();
      loadStats();
      loadAllStudentsForAnalytics();
    } catch (err) {
      showToast('error', 'Delete Failed', err.message);
      setDeleteModal((prev) => ({ ...prev, deleting: false }));
    }
  };

  // Reset to seed data
  const handleResetSeed = async () => {
    try {
      await studentService.resetSeed();
      showToast('info', 'Database Reset', 'Student database has been restored to sample seed data.');
      loadStudents();
      loadStats();
      loadAllStudentsForAnalytics();
    } catch (err) {
      showToast('error', 'Reset Failed', err.message);
    }
  };

  // Export CSV
  const handleExportCSV = async () => {
    try {
      const res = await studentService.getStudents(filters);
      const dataToExport = res.data || [];

      if (dataToExport.length === 0) {
        showToast('info', 'No Data', 'No student records to export.');
        return;
      }

      const headers = ['ID', 'Name', 'Roll No', 'Email', 'Phone', 'Age', 'Gender', 'Branch', 'Year', 'Semester', 'Course', 'GPA', 'Attendance (%)', 'Status', 'Enrollment Date', 'Address', 'Guardian Name', 'Guardian Phone'];
      
      const csvRows = [
        headers.join(','),
        ...dataToExport.map((s) =>
          [
            `"${s.id}"`,
            `"${s.name}"`,
            `"${s.rollNo}"`,
            `"${s.email}"`,
            `"${s.phone || ''}"`,
            s.age,
            `"${s.gender}"`,
            `"${s.branch}"`,
            `"${s.year}"`,
            s.semester || 1,
            `"${s.course || ''}"`,
            s.gpa,
            s.attendance,
            `"${s.status}"`,
            `"${s.enrollmentDate || ''}"`,
            `"${(s.address || '').replace(/"/g, '""')}"`,
            `"${s.guardianName || ''}"`,
            `"${s.guardianPhone || ''}"`,
          ].join(',')
        ),
      ];

      const csvBlob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(csvBlob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `students_export_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast('success', 'Export Ready', `Downloaded ${dataToExport.length} student records as CSV.`);
    } catch (err) {
      showToast('error', 'Export Failed', err.message);
    }
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* App Header & Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenAddModal={() => setStudentModal({ isOpen: true, data: null })}
        onResetSeed={handleResetSeed}
        totalStudents={stats?.totalStudents || 0}
      />

      {/* Main Content Area */}
      <main className="main-content">
        {/* TAB 1: DASHBOARD OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="tab-pane fade-in">
            {/* Top Welcome Banner */}
            <div className="welcome-banner">
              <div className="welcome-text">
                <h2>Welcome to Academic Portal</h2>
                <p>Monitor student progress, track departmental performance, and manage enrollments effortlessly.</p>
              </div>
              <div className="welcome-cta">
                <button
                  className="btn btn-primary"
                  onClick={() => setStudentModal({ isOpen: true, data: null })}
                >
                  <Plus size={18} />
                  <span>Enroll New Student</span>
                </button>
              </div>
            </div>

            {/* KPI Metrics */}
            <StatsCards stats={stats} loading={statsLoading} />

            {/* Visual Charts Preview */}
            <div className="dashboard-section-header">
              <h3 className="section-title">Department & Academic Insights</h3>
              <button className="link-btn" onClick={() => setActiveTab('analytics')}>
                View Detailed Analytics →
              </button>
            </div>
            <AnalyticsCharts stats={stats} students={allStudentsUnpaginated} />

            {/* Quick Students Directory */}
            <div className="dashboard-section-header mt-8">
              <h3 className="section-title">Student Directory & Records</h3>
              <span className="section-subtitle">Real-time database records</span>
            </div>

            <StudentFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              onExportCSV={handleExportCSV}
              totalCount={pagination.total}
            />

            <StudentTable
              students={students}
              loading={loading}
              onView={(student) => setDetailsModal({ isOpen: true, student })}
              onEdit={(student) => setStudentModal({ isOpen: true, data: student })}
              onDelete={(student) => setDeleteModal({ isOpen: true, student, deleting: false })}
              pagination={pagination}
              onPageChange={(page) => setPagination((prev) => ({ ...prev, page }))}
            />
          </div>
        )}

        {/* TAB 2: STUDENTS DIRECTORY */}
        {activeTab === 'students' && (
          <div className="tab-pane fade-in">
            <div className="page-header-row">
              <div>
                <h2 className="page-title">Students Directory</h2>
                <p className="page-subtitle">Search, filter, edit and manage all enrolled students</p>
              </div>
              <div className="page-header-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => setStudentModal({ isOpen: true, data: null })}
                >
                  <Plus size={18} />
                  <span>Enroll Student</span>
                </button>
              </div>
            </div>

            <StudentFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              onExportCSV={handleExportCSV}
              totalCount={pagination.total}
            />

            <StudentTable
              students={students}
              loading={loading}
              onView={(student) => setDetailsModal({ isOpen: true, student })}
              onEdit={(student) => setStudentModal({ isOpen: true, data: student })}
              onDelete={(student) => setDeleteModal({ isOpen: true, student, deleting: false })}
              pagination={pagination}
              onPageChange={(page) => setPagination((prev) => ({ ...prev, page }))}
            />
          </div>
        )}

        {/* TAB 3: ANALYTICS & INSIGHTS */}
        {activeTab === 'analytics' && (
          <div className="tab-pane fade-in">
            <div className="page-header-row">
              <div>
                <h2 className="page-title">Institutional Analytics</h2>
                <p className="page-subtitle">Detailed breakdown of branch demographics, batches, and GPA metrics</p>
              </div>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  loadStats();
                  loadAllStudentsForAnalytics();
                }}
              >
                <RefreshCw size={16} />
                <span>Refresh Insights</span>
              </button>
            </div>

            <StatsCards stats={stats} loading={statsLoading} />

            <div className="mt-6">
              <AnalyticsCharts stats={stats} students={allStudentsUnpaginated} />
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <StudentModal
        isOpen={studentModal.isOpen}
        initialData={studentModal.data}
        onClose={() => setStudentModal({ isOpen: false, data: null })}
        onSubmit={handleStudentSubmit}
      />

      <StudentDetailsModal
        isOpen={detailsModal.isOpen}
        student={detailsModal.student}
        onClose={() => setDetailsModal({ isOpen: false, student: null })}
        onEdit={(student) => setStudentModal({ isOpen: true, data: student })}
      />

      <DeleteModal
        isOpen={deleteModal.isOpen}
        student={deleteModal.student}
        deleting={deleteModal.deleting}
        onClose={() => setDeleteModal({ isOpen: false, student: null, deleting: false })}
        onConfirm={handleDeleteConfirm}
      />

      {/* Footer */}
      <footer className="app-footer">
        <p>© 2026 EduMetrics Student Information System • Full Stack React & Node.js Application</p>
      </footer>
    </div>
  );
}
