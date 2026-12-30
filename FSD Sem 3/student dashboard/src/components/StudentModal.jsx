import React, { useState, useEffect } from 'react';
import { X, UserPlus, UserCheck, AlertCircle } from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  rollNo: '',
  email: '',
  phone: '',
  age: 20,
  gender: 'Male',
  course: 'B.Tech Computer Science',
  branch: 'CSE',
  year: '1st Year',
  semester: 1,
  gpa: 8.5,
  attendance: 90,
  status: 'Active',
  address: '',
  guardianName: '',
  guardianPhone: '',
};

export default function StudentModal({ isOpen, onClose, onSubmit, initialData = null }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEdit = Boolean(initialData && initialData.id);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        rollNo: initialData.rollNo || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        age: initialData.age || 20,
        gender: initialData.gender || 'Male',
        course: initialData.course || '',
        branch: initialData.branch || 'CSE',
        year: initialData.year || '1st Year',
        semester: initialData.semester || 1,
        gpa: initialData.gpa !== undefined ? initialData.gpa : 8.0,
        attendance: initialData.attendance !== undefined ? initialData.attendance : 85,
        status: initialData.status || 'Active',
        address: initialData.address || '',
        guardianName: initialData.guardianName || '',
        guardianPhone: initialData.guardianPhone || '',
      });
    } else {
      setFormData(INITIAL_FORM);
    }
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      // Auto update course when branch changes if course was default
      if (name === 'branch') {
        const courseMap = {
          CSE: 'B.Tech Computer Science',
          AIML: 'B.Tech Artificial Intelligence',
          DS: 'B.Tech Data Science',
          ECE: 'B.Tech Electronics & Comm',
          ELCE: 'B.Tech Electrical & Computer',
        };
        if (courseMap[value]) {
          updated.course = courseMap[value];
        }
      }
      return updated;
    });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full Name is required';
    if (!formData.rollNo.trim()) errs.rollNo = 'Roll Number is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (formData.age < 16 || formData.age > 80) {
      errs.age = 'Age must be between 16 and 80';
    }
    if (formData.gpa < 0 || formData.gpa > 10) {
      errs.gpa = 'GPA must be between 0.0 and 10.0';
    }
    if (formData.attendance < 0 || formData.attendance > 100) {
      errs.attendance = 'Attendance must be between 0% and 100%';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message || 'Submission failed' }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            {isEdit ? (
              <UserCheck className="modal-header-icon text-indigo" size={22} />
            ) : (
              <UserPlus className="modal-header-icon text-indigo" size={22} />
            )}
            <div>
              <h2 className="modal-title">{isEdit ? 'Edit Student Details' : 'Enroll New Student'}</h2>
              <p className="modal-subtitle">
                {isEdit ? `Updating profile of ${formData.name || 'Student'}` : 'Fill in the information below to add a student record.'}
              </p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {errors.form && (
            <div className="form-error-banner">
              <AlertCircle size={18} />
              <span>{errors.form}</span>
            </div>
          )}

          <div className="form-sections-wrapper">
            {/* Section 1: Basic Info */}
            <div className="form-section">
              <h4 className="section-heading">Personal & Contact Info</h4>
              <div className="form-grid">
                <div className="form-group col-span-2">
                  <label className="form-label">
                    Full Name <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="e.g. Aarav Sharma"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Roll Number <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    name="rollNo"
                    className={`form-input ${errors.rollNo ? 'input-error' : ''}`}
                    placeholder="e.g. 2024-CSE-001"
                    value={formData.rollNo}
                    onChange={handleChange}
                  />
                  {errors.rollNo && <span className="error-text">{errors.rollNo}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Email Address <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="student@college.edu"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-input"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input
                    type="number"
                    name="age"
                    min="16"
                    max="80"
                    className={`form-input ${errors.age ? 'input-error' : ''}`}
                    value={formData.age}
                    onChange={handleChange}
                  />
                  {errors.age && <span className="error-text">{errors.age}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select name="gender" className="form-input" value={formData.gender} onChange={handleChange}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group col-span-2">
                  <label className="form-label">Residential Address</label>
                  <input
                    type="text"
                    name="address"
                    className="form-input"
                    placeholder="Flat / House No, Street, City"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Academic Info */}
            <div className="form-section">
              <h4 className="section-heading">Academic Information</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">
                    Branch <span className="req">*</span>
                  </label>
                  <select name="branch" className="form-input" value={formData.branch} onChange={handleChange}>
                    <option value="CSE">CSE (Computer Science)</option>
                    <option value="AIML">AIML (AI & Machine Learning)</option>
                    <option value="DS">DS (Data Science)</option>
                    <option value="ECE">ECE (Electronics & Comm)</option>
                    <option value="ELCE">ELCE (Electrical & Computer)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Year <span className="req">*</span>
                  </label>
                  <select name="year" className="form-input" value={formData.year} onChange={handleChange}>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Current Semester</label>
                  <select name="semester" className="form-input" value={formData.semester} onChange={handleChange}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                      <option key={s} value={s}>Semester {s}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Course Program</label>
                  <input
                    type="text"
                    name="course"
                    className="form-input"
                    value={formData.course}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Cumulative GPA (Scale: 10.0)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    name="gpa"
                    className={`form-input ${errors.gpa ? 'input-error' : ''}`}
                    value={formData.gpa}
                    onChange={handleChange}
                  />
                  {errors.gpa && <span className="error-text">{errors.gpa}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Attendance (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    name="attendance"
                    className={`form-input ${errors.attendance ? 'input-error' : ''}`}
                    value={formData.attendance}
                    onChange={handleChange}
                  />
                  {errors.attendance && <span className="error-text">{errors.attendance}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Enrollment Status</label>
                  <select name="status" className="form-input" value={formData.status} onChange={handleChange}>
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Graduated">Graduated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3: Guardian Info */}
            <div className="form-section">
              <h4 className="section-heading">Guardian / Parent Details</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Guardian Name</label>
                  <input
                    type="text"
                    name="guardianName"
                    className="form-input"
                    placeholder="Parent / Guardian Name"
                    value={formData.guardianName}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Guardian Phone</label>
                  <input
                    type="text"
                    name="guardianPhone"
                    className="form-input"
                    placeholder="+91 98765 00000"
                    value={formData.guardianPhone}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
