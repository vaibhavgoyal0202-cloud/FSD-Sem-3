import React from 'react';
import { Search, Filter, ArrowUpDown, Download, RotateCcw, X } from 'lucide-react';

export default function StudentFilters({
  filters,
  onFilterChange,
  onResetFilters,
  onExportCSV,
  totalCount,
}) {
  const branches = ['CSE', 'AIML', 'DS', 'ECE', 'ELCE'];
  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
  const statuses = ['Active', 'On Leave', 'Graduated'];

  const hasActiveFilters =
    Boolean(filters.search) ||
    filters.branch !== 'all' ||
    filters.year !== 'all' ||
    filters.status !== 'all' ||
    filters.sortBy !== 'name' ||
    filters.sortOrder !== 'asc';

  return (
    <div className="filters-container">
      <div className="filters-top-row">
        {/* Search input */}
        <div className="search-input-wrapper">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, roll no, email, or course..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
          {filters.search && (
            <button
              className="search-clear-btn"
              onClick={() => onFilterChange('search', '')}
              title="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Action buttons (Export, Reset) */}
        <div className="filter-actions-group">
          {hasActiveFilters && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={onResetFilters}
              title="Clear all filters"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          )}

          <button
            className="btn btn-secondary btn-sm"
            onClick={onExportCSV}
            title="Download student data as CSV"
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Dropdown Filters row */}
      <div className="filters-dropdowns-row">
        {/* Branch Filter */}
        <div className="filter-item">
          <label className="filter-label">Branch</label>
          <select
            className="filter-select"
            value={filters.branch}
            onChange={(e) => onFilterChange('branch', e.target.value)}
          >
            <option value="all">All Branches</option>
            {branches.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        {/* Year Filter */}
        <div className="filter-item">
          <label className="filter-label">Year</label>
          <select
            className="filter-select"
            value={filters.year}
            onChange={(e) => onFilterChange('year', e.target.value)}
          >
            <option value="all">All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="filter-item">
          <label className="filter-label">Status</label>
          <select
            className="filter-select"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            <option value="all">All Statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div className="filter-item">
          <label className="filter-label">Sort By</label>
          <div className="sort-controls">
            <select
              className="filter-select"
              value={filters.sortBy}
              onChange={(e) => onFilterChange('sortBy', e.target.value)}
            >
              <option value="name">Name</option>
              <option value="rollNo">Roll No</option>
              <option value="gpa">GPA</option>
              <option value="attendance">Attendance</option>
              <option value="age">Age</option>
            </select>

            <button
              className="sort-order-btn"
              onClick={() => onFilterChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
              title={`Sort order: ${filters.sortOrder === 'asc' ? 'Ascending' : 'Descending'}`}
            >
              <ArrowUpDown size={16} />
              <span>{filters.sortOrder.toUpperCase()}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
