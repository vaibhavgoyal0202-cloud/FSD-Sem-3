const API_BASE = '/api/students';

export const studentService = {
  // Get all students with search & filters
  async getStudents(params = {}) {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.branch && params.branch !== 'all') query.append('branch', params.branch);
    if (params.year && params.year !== 'all') query.append('year', params.year);
    if (params.status && params.status !== 'all') query.append('status', params.status);
    if (params.sortBy) query.append('sortBy', params.sortBy);
    if (params.sortOrder) query.append('sortOrder', params.sortOrder);
    if (params.page) query.append('page', params.page);
    if (params.limit) query.append('limit', params.limit);

    const url = query.toString() ? `${API_BASE}?${query.toString()}` : API_BASE;
    const res = await fetch(url);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Failed to fetch students (${res.status})`);
    }
    return res.json();
  },

  // Get student by ID
  async getStudentById(id) {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Failed to fetch student profile');
    }
    return res.json();
  },

  // Add new student
  async createStudent(studentData) {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentData),
    });
    const result = await res.json();
    if (!res.ok) {
      throw new Error(result.message || 'Failed to create student');
    }
    return result;
  },

  // Update existing student
  async updateStudent(id, studentData) {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentData),
    });
    const result = await res.json();
    if (!res.ok) {
      throw new Error(result.message || 'Failed to update student');
    }
    return result;
  },

  // Delete student
  async deleteStudent(id) {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    const result = await res.json();
    if (!res.ok) {
      throw new Error(result.message || 'Failed to delete student');
    }
    return result;
  },

  // Get overview stats
  async getStats() {
    const res = await fetch(`${API_BASE}/stats/overview`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Failed to fetch overview stats');
    }
    return res.json();
  },

  // Reset database to seed
  async resetSeed() {
    const res = await fetch(`${API_BASE}/bulk-seed`, { method: 'POST' });
    const result = await res.json();
    if (!res.ok) {
      throw new Error(result.message || 'Failed to reset seed data');
    }
    return result;
  },
};
