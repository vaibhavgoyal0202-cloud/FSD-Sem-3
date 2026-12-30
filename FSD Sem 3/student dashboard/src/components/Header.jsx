import React from 'react';
import { 
  GraduationCap, 
  Sun, 
  Moon, 
  Plus, 
  RotateCcw, 
  LayoutDashboard, 
  Users, 
  BarChart3,
  Sparkles
} from 'lucide-react';

export default function Header({
  activeTab,
  setActiveTab,
  theme,
  toggleTheme,
  onOpenAddModal,
  onResetSeed,
  totalStudents,
}) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-logo-wrapper">
          <GraduationCap className="brand-icon" size={28} />
        </div>
        <div className="brand-info">
          <h1 className="brand-title">EduMetrics</h1>
          <span className="brand-subtitle">Student Information System</span>
        </div>
      </div>

      <nav className="header-nav">
        <button
          className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </button>
        <button
          className={`nav-tab ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          <Users size={18} />
          <span>Students</span>
          {totalStudents > 0 && <span className="tab-badge">{totalStudents}</span>}
        </button>
        <button
          className={`nav-tab ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart3 size={18} />
          <span>Analytics</span>
        </button>
      </nav>

      <div className="header-actions">
        <button
          className="btn btn-secondary btn-icon-only"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          className="btn btn-secondary btn-sm"
          onClick={onResetSeed}
          title="Reset database to sample records"
        >
          <RotateCcw size={16} />
          <span className="hide-mobile">Reset Seed</span>
        </button>

        <button
          className="btn btn-primary btn-sm"
          onClick={onOpenAddModal}
        >
          <Plus size={18} />
          <span>Add Student</span>
        </button>
      </div>
    </header>
  );
}
