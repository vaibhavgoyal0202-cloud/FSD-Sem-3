import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, '../data/students.json');

// Helper function to read students data
const readData = () => {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error('Error reading students data:', error);
    return [];
  }
};

// Helper function to write students data
const writeData = (data) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing students data:', error);
  }
};

// GET /api/students
export const getAllStudents = (req, res) => {
  try {
    let students = readData();
    const { search, branch, year, status, sortBy, sortOrder = 'asc', page, limit } = req.query;

    // Search filter (name, rollNo, email, course, branch)
    if (search && search.trim() !== '') {
      const q = search.trim().toLowerCase();
      students = students.filter(
        (s) =>
          (s.name && s.name.toLowerCase().includes(q)) ||
          (s.rollNo && s.rollNo.toLowerCase().includes(q)) ||
          (s.email && s.email.toLowerCase().includes(q)) ||
          (s.course && s.course.toLowerCase().includes(q)) ||
          (s.branch && s.branch.toLowerCase().includes(q))
      );
    }

    // Branch filter
    if (branch && branch.trim() !== '' && branch !== 'all') {
      students = students.filter(
        (s) => s.branch && s.branch.toLowerCase() === branch.trim().toLowerCase()
      );
    }

    // Year filter
    if (year && year.trim() !== '' && year !== 'all') {
      students = students.filter(
        (s) => s.year && s.year.toLowerCase() === year.trim().toLowerCase()
      );
    }

    // Status filter
    if (status && status.trim() !== '' && status !== 'all') {
      students = students.filter(
        (s) => s.status && s.status.toLowerCase() === status.trim().toLowerCase()
      );
    }

    // Sorting
    if (sortBy) {
      students.sort((a, b) => {
        let valA = a[sortBy];
        let valB = b[sortBy];

        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return sortOrder === 'desc' ? 1 : -1;
        if (valA > valB) return sortOrder === 'desc' ? -1 : 1;
        return 0;
      });
    }

    const totalCount = students.length;

    // Pagination
    if (page && limit) {
      const pageNum = parseInt(page, 10) || 1;
      const limitNum = parseInt(limit, 10) || 10;
      const startIndex = (pageNum - 1) * limitNum;
      students = students.slice(startIndex, startIndex + limitNum);

      return res.json({
        success: true,
        data: students,
        pagination: {
          total: totalCount,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(totalCount / limitNum),
        },
      });
    }

    res.json({
      success: true,
      total: totalCount,
      data: students,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving students', error: error.message });
  }
};

// GET /api/students/:id
export const getStudentById = (req, res) => {
  try {
    const students = readData();
    const student = students.find((s) => s.id === req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving student', error: error.message });
  }
};

// POST /api/students
export const createStudent = (req, res) => {
  try {
    const {
      name,
      rollNo,
      email,
      phone,
      age,
      gender,
      course,
      branch,
      year,
      semester,
      gpa,
      attendance,
      status,
      address,
      guardianName,
      guardianPhone,
    } = req.body;

    // Validation
    if (!name || !rollNo || !email || !branch || !year) {
      return res.status(400).json({
        success: false,
        message: 'Please provide required fields: name, rollNo, email, branch, and year.',
      });
    }

    const students = readData();

    // Check duplicate rollNo or email
    const existing = students.find(
      (s) => s.rollNo.toLowerCase() === rollNo.toLowerCase() || s.email.toLowerCase() === email.toLowerCase()
    );
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'A student with this Roll Number or Email already exists.',
      });
    }

    const newStudent = {
      id: `std-${Date.now().toString().slice(-6)}`,
      name: name.trim(),
      rollNo: rollNo.trim().toUpperCase(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : '',
      age: Number(age) || 20,
      gender: gender || 'Other',
      course: course ? course.trim() : `B.Tech ${branch.trim()}`,
      branch: branch.trim().toUpperCase(),
      year: year.trim(),
      semester: Number(semester) || 1,
      gpa: Number(gpa) ? parseFloat(Number(gpa).toFixed(2)) : 8.0,
      attendance: Number(attendance) || 85,
      status: status || 'Active',
      enrollmentDate: new Date().toISOString().split('T')[0],
      address: address ? address.trim() : '',
      guardianName: guardianName ? guardianName.trim() : '',
      guardianPhone: guardianPhone ? guardianPhone.trim() : '',
    };

    students.unshift(newStudent);
    writeData(students);

    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: newStudent,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error creating student', error: error.message });
  }
};

// PUT /api/students/:id
export const updateStudent = (req, res) => {
  try {
    const { id } = req.params;
    const students = readData();
    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const updatedData = { ...students[index], ...req.body };

    // Format fields
    if (req.body.age !== undefined) updatedData.age = Number(req.body.age);
    if (req.body.gpa !== undefined) updatedData.gpa = parseFloat(Number(req.body.gpa).toFixed(2));
    if (req.body.attendance !== undefined) updatedData.attendance = Number(req.body.attendance);
    if (req.body.semester !== undefined) updatedData.semester = Number(req.body.semester);
    if (req.body.rollNo) updatedData.rollNo = req.body.rollNo.toUpperCase();

    students[index] = updatedData;
    writeData(students);

    res.json({
      success: true,
      message: 'Student updated successfully',
      data: updatedData,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error updating student', error: error.message });
  }
};

// DELETE /api/students/:id
export const deleteStudent = (req, res) => {
  try {
    const { id } = req.params;
    const students = readData();
    const student = students.find((s) => s.id === id);

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const filtered = students.filter((s) => s.id !== id);
    writeData(filtered);

    res.json({
      success: true,
      message: `Student ${student.name} deleted successfully`,
      data: student,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error deleting student', error: error.message });
  }
};

// GET /api/students/stats/overview
export const getStatsOverview = (req, res) => {
  try {
    const students = readData();
    const total = students.length;

    if (total === 0) {
      return res.json({
        success: true,
        data: {
          totalStudents: 0,
          avgGpa: 0,
          avgAttendance: 0,
          branchCount: 0,
          branchBreakdown: {},
          yearBreakdown: {},
          statusBreakdown: {},
        },
      });
    }

    const totalGpa = students.reduce((acc, s) => acc + (Number(s.gpa) || 0), 0);
    const totalAttendance = students.reduce((acc, s) => acc + (Number(s.attendance) || 0), 0);

    const branchBreakdown = {};
    const yearBreakdown = {};
    const statusBreakdown = {};

    students.forEach((s) => {
      // Branch
      const b = s.branch || 'Unknown';
      branchBreakdown[b] = (branchBreakdown[b] || 0) + 1;

      // Year
      const y = s.year || 'Unknown';
      yearBreakdown[y] = (yearBreakdown[y] || 0) + 1;

      // Status
      const st = s.status || 'Active';
      statusBreakdown[st] = (statusBreakdown[st] || 0) + 1;
    });

    res.json({
      success: true,
      data: {
        totalStudents: total,
        avgGpa: parseFloat((totalGpa / total).toFixed(2)),
        avgAttendance: Math.round(totalAttendance / total),
        branchCount: Object.keys(branchBreakdown).length,
        branchBreakdown,
        yearBreakdown,
        statusBreakdown,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error calculating stats', error: error.message });
  }
};

// POST /api/students/bulk-seed (reset to default sample data)
export const resetSeedData = (req, res) => {
  try {
    const initialSeed = [
      {
        id: "std-101",
        name: "Aarav Sharma",
        rollNo: "2023-CSE-001",
        email: "aarav.sharma@college.edu",
        phone: "+91 98765 43210",
        age: 20,
        gender: "Male",
        course: "B.Tech Computer Science",
        branch: "CSE",
        year: "2nd Year",
        semester: 4,
        gpa: 8.95,
        attendance: 92,
        status: "Active",
        enrollmentDate: "2023-08-01",
        address: "B-42, Silicon Enclave, Tech City",
        guardianName: "Ramesh Sharma",
        guardianPhone: "+91 98765 11111"
      },
      {
        id: "std-102",
        name: "Ananya Patel",
        rollNo: "2022-AIML-014",
        email: "ananya.patel@college.edu",
        phone: "+91 98765 43211",
        age: 21,
        gender: "Female",
        course: "B.Tech Artificial Intelligence",
        branch: "AIML",
        year: "3rd Year",
        semester: 6,
        gpa: 9.40,
        attendance: 96,
        status: "Active",
        enrollmentDate: "2022-08-01",
        address: "404, Neural Heights, AI Park",
        guardianName: "Suresh Patel",
        guardianPhone: "+91 98765 22222"
      },
      {
        id: "std-103",
        name: "Rohan Verma",
        rollNo: "2024-DS-008",
        email: "rohan.verma@college.edu",
        phone: "+91 98765 43212",
        age: 19,
        gender: "Male",
        course: "B.Tech Data Science",
        branch: "DS",
        year: "1st Year",
        semester: 2,
        gpa: 7.85,
        attendance: 84,
        status: "Active",
        enrollmentDate: "2024-08-01",
        address: "12/A, Matrix Green, Central City",
        guardianName: "Mahesh Verma",
        guardianPhone: "+91 98765 33333"
      },
      {
        id: "std-104",
        name: "Priya Sen",
        rollNo: "2021-ECE-032",
        email: "priya.sen@college.edu",
        phone: "+91 98765 43213",
        age: 22,
        gender: "Female",
        course: "B.Tech Electronics & Comm",
        branch: "ECE",
        year: "4th Year",
        semester: 8,
        gpa: 8.70,
        attendance: 90,
        status: "Graduated",
        enrollmentDate: "2021-08-01",
        address: "Block 7, Wave Villa, North Campus",
        guardianName: "Animesh Sen",
        guardianPhone: "+91 98765 44444"
      },
      {
        id: "std-105",
        name: "Vikram Singh",
        rollNo: "2023-ELCE-019",
        email: "vikram.singh@college.edu",
        phone: "+91 98765 43214",
        age: 20,
        gender: "Male",
        course: "B.Tech Electrical & Computer",
        branch: "ELCE",
        year: "2nd Year",
        semester: 3,
        gpa: 7.45,
        attendance: 78,
        status: "On Leave",
        enrollmentDate: "2023-08-01",
        address: "99, Circuit Avenue, East Colony",
        guardianName: "Rajendra Singh",
        guardianPhone: "+91 98765 55555"
      },
      {
        id: "std-106",
        name: "Sneha Gupta",
        rollNo: "2022-CSE-055",
        email: "sneha.gupta@college.edu",
        phone: "+91 98765 43215",
        age: 21,
        gender: "Female",
        course: "B.Tech Computer Science",
        branch: "CSE",
        year: "3rd Year",
        semester: 5,
        gpa: 9.15,
        attendance: 94,
        status: "Active",
        enrollmentDate: "2022-08-01",
        address: "Flat 302, Cyber Tower, South Hub",
        guardianName: "Deepak Gupta",
        guardianPhone: "+91 98765 66666"
      },
      {
        id: "std-107",
        name: "Aditya Rao",
        rollNo: "2024-AIML-003",
        email: "aditya.rao@college.edu",
        phone: "+91 98765 43216",
        age: 19,
        gender: "Male",
        course: "B.Tech Artificial Intelligence",
        branch: "AIML",
        year: "1st Year",
        semester: 1,
        gpa: 8.10,
        attendance: 88,
        status: "Active",
        enrollmentDate: "2024-08-01",
        address: "77, Innovation Street, Midtown",
        guardianName: "Kishore Rao",
        guardianPhone: "+91 98765 77777"
      },
      {
        id: "std-108",
        name: "Ishita Roy",
        rollNo: "2023-DS-027",
        email: "ishita.roy@college.edu",
        phone: "+91 98765 43217",
        age: 20,
        gender: "Female",
        course: "B.Tech Data Science",
        branch: "DS",
        year: "2nd Year",
        semester: 4,
        gpa: 8.60,
        attendance: 91,
        status: "Active",
        enrollmentDate: "2023-08-01",
        address: "501, Algorithm Heights, Tech City",
        guardianName: "Subir Roy",
        guardianPhone: "+91 98765 88888"
      }
    ];

    writeData(initialSeed);
    res.json({
      success: true,
      message: 'Database reset to initial seed data',
      data: initialSeed,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error resetting seed data', error: error.message });
  }
};
