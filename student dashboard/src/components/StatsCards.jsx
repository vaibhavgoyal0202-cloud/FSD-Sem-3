import React from 'react';
import { Users, Award, CalendarCheck, BookOpen, TrendingUp, CheckCircle } from 'lucide-react';

export default function StatsCards({ stats, loading }) {
  if (loading) {
    return (
      <div className="stats-grid">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="stat-card skeleton-card">
            <div className="skeleton skeleton-title"></div>
            <div className="skeleton skeleton-value"></div>
          </div>
        ))}
      </div>
    );
  }

  const {
    totalStudents = 0,
    avgGpa = 0,
    avgAttendance = 0,
    branchCount = 0,
    statusBreakdown = {},
  } = stats || {};

  const activeCount = statusBreakdown['Active'] || 0;

  return (
    <div className="stats-grid">
      {/* Total Students Card */}
      <div className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Total Students</span>
          <div className="stat-icon-wrapper icon-blue">
            <Users size={22} />
          </div>
        </div>
        <div className="stat-body">
          <h3 className="stat-value">{totalStudents}</h3>
          <div className="stat-subtext">
            <span className="badge badge-success">
              <CheckCircle size={12} /> {activeCount} Active
            </span>
            <span className="subtext-muted">Enrolled</span>
          </div>
        </div>
      </div>

      {/* Average GPA Card */}
      <div className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Average GPA</span>
          <div className="stat-icon-wrapper icon-purple">
            <Award size={22} />
          </div>
        </div>
        <div className="stat-body">
          <div className="stat-value-row">
            <h3 className="stat-value">{avgGpa.toFixed(2)}</h3>
            <span className="stat-unit">/ 10.0</span>
          </div>
          <div className="stat-subtext">
            <span className={`badge ${avgGpa >= 8.5 ? 'badge-primary' : avgGpa >= 7.5 ? 'badge-info' : 'badge-warning'}`}>
              <TrendingUp size={12} /> {avgGpa >= 8.5 ? 'Distinction Tier' : avgGpa >= 7.5 ? 'First Class' : 'Average'}
            </span>
          </div>
        </div>
      </div>

      {/* Average Attendance Card */}
      <div className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Avg. Attendance</span>
          <div className="stat-icon-wrapper icon-emerald">
            <CalendarCheck size={22} />
          </div>
        </div>
        <div className="stat-body">
          <div className="stat-value-row">
            <h3 className="stat-value">{avgAttendance}%</h3>
          </div>
          <div className="progress-bar-container">
            <div
              className="progress-bar-fill"
              style={{
                width: `${Math.min(avgAttendance, 100)}%`,
                backgroundColor: avgAttendance >= 85 ? '#10b981' : avgAttendance >= 75 ? '#f59e0b' : '#ef4444',
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Departments Card */}
      <div className="stat-card">
        <div className="stat-header">
          <span className="stat-label">Departments</span>
          <div className="stat-icon-wrapper icon-amber">
            <BookOpen size={22} />
          </div>
        </div>
        <div className="stat-body">
          <h3 className="stat-value">{branchCount}</h3>
          <div className="stat-subtext">
            <span className="badge badge-neutral">Branches Active</span>
            <span className="subtext-muted">CSE, AIML, DS, ECE, ELCE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
