import React from 'react';
import { BarChart3, PieChart, GraduationCap, Activity } from 'lucide-react';

const BRANCH_COLORS = {
  CSE: '#6366f1',
  AIML: '#ec4899',
  DS: '#06b6d4',
  ECE: '#f59e0b',
  ELCE: '#10b981',
};

const YEAR_COLORS = {
  '1st Year': '#8b5cf6',
  '2nd Year': '#3b82f6',
  '3rd Year': '#10b981',
  '4th Year': '#f97316',
};

export default function AnalyticsCharts({ stats, students = [] }) {
  const {
    totalStudents = 0,
    branchBreakdown = {},
    yearBreakdown = {},
    statusBreakdown = {},
  } = stats || {};

  // Compute GPA brackets
  const gpaBrackets = {
    'Outstanding (9.0+)': 0,
    'Excellent (8.0 - 8.9)': 0,
    'Good (7.0 - 7.9)': 0,
    'Average (< 7.0)': 0,
  };

  students.forEach((s) => {
    const gpa = Number(s.gpa) || 0;
    if (gpa >= 9.0) gpaBrackets['Outstanding (9.0+)']++;
    else if (gpa >= 8.0) gpaBrackets['Excellent (8.0 - 8.9)']++;
    else if (gpa >= 7.0) gpaBrackets['Good (7.0 - 7.9)']++;
    else gpaBrackets['Average (< 7.0)']++;
  });

  return (
    <div className="analytics-grid">
      {/* Branch Distribution Card */}
      <div className="analytics-card">
        <div className="card-header">
          <div className="card-title-group">
            <BarChart3 className="card-header-icon text-indigo" size={20} />
            <h3 className="card-title">Branch Distribution</h3>
          </div>
          <span className="card-badge">{Object.keys(branchBreakdown).length} Departments</span>
        </div>
        <div className="chart-bars-list">
          {Object.entries(branchBreakdown).map(([branch, count]) => {
            const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
            const color = BRANCH_COLORS[branch] || '#6366f1';
            return (
              <div key={branch} className="chart-bar-item">
                <div className="bar-label-row">
                  <span className="bar-name">
                    <span className="color-dot" style={{ backgroundColor: color }}></span>
                    {branch}
                  </span>
                  <span className="bar-values">
                    <strong>{count}</strong> ({percentage}%)
                  </span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${percentage}%`, backgroundColor: color }}
                  ></div>
                </div>
              </div>
            );
          })}
          {Object.keys(branchBreakdown).length === 0 && (
            <p className="empty-chart-text">No student branch data available.</p>
          )}
        </div>
      </div>

      {/* Year-wise Enrollment Card */}
      <div className="analytics-card">
        <div className="card-header">
          <div className="card-title-group">
            <GraduationCap className="card-header-icon text-violet" size={20} />
            <h3 className="card-title">Year-wise Enrollment</h3>
          </div>
          <span className="card-badge">Academic Batches</span>
        </div>
        <div className="chart-bars-list">
          {['1st Year', '2nd Year', '3rd Year', '4th Year'].map((year) => {
            const count = yearBreakdown[year] || 0;
            const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
            const color = YEAR_COLORS[year] || '#8b5cf6';
            return (
              <div key={year} className="chart-bar-item">
                <div className="bar-label-row">
                  <span className="bar-name">
                    <span className="color-dot" style={{ backgroundColor: color }}></span>
                    {year}
                  </span>
                  <span className="bar-values">
                    <strong>{count}</strong> students ({percentage}%)
                  </span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${percentage}%`, backgroundColor: color }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Academic Performance (GPA Distribution) */}
      <div className="analytics-card">
        <div className="card-header">
          <div className="card-title-group">
            <Activity className="card-header-icon text-emerald" size={20} />
            <h3 className="card-title">Academic GPA Tiers</h3>
          </div>
          <span className="card-badge">GPA / 10.0</span>
        </div>
        <div className="chart-bars-list">
          {Object.entries(gpaBrackets).map(([tier, count]) => {
            const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
            let color = '#10b981';
            if (tier.startsWith('Outstanding')) color = '#8b5cf6';
            else if (tier.startsWith('Excellent')) color = '#3b82f6';
            else if (tier.startsWith('Good')) color = '#10b981';
            else color = '#f59e0b';

            return (
              <div key={tier} className="chart-bar-item">
                <div className="bar-label-row">
                  <span className="bar-name">
                    <span className="color-dot" style={{ backgroundColor: color }}></span>
                    {tier}
                  </span>
                  <span className="bar-values">
                    <strong>{count}</strong> ({percentage}%)
                  </span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${percentage}%`, backgroundColor: color }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Enrollment Status Overview */}
      <div className="analytics-card">
        <div className="card-header">
          <div className="card-title-group">
            <PieChart className="card-header-icon text-amber" size={20} />
            <h3 className="card-title">Enrollment Status</h3>
          </div>
          <span className="card-badge">Lifecycle</span>
        </div>
        <div className="status-pill-grid">
          {['Active', 'On Leave', 'Graduated'].map((status) => {
            const count = statusBreakdown[status] || 0;
            const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
            const statusClass =
              status === 'Active' ? 'status-active' : status === 'On Leave' ? 'status-leave' : 'status-graduated';

            return (
              <div key={status} className={`status-stat-box ${statusClass}`}>
                <div className="status-stat-count">{count}</div>
                <div className="status-stat-label">{status}</div>
                <div className="status-stat-pct">{percentage}% of cohort</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
