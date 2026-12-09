// ==========================================================================
// VISHWAKARMA INSTITUTE OF TECHNOLOGY, PUNE (VIT PUNE)
// BIOMETRIC IDENTITY API SERVER
// ==========================================================================
const express = require('express');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(cors());

// Serve static frontend files
app.use(express.static(__dirname));

const HMAC_SECRET_KEY = "VIT_PUNE_SECRET_KEY_2026";

// Mock Database of VIT Pune Students
let studentsDB = [
  {
    prn: "12410101",
    name: "Aarav Sharma",
    branch: "Computer Engineering",
    year: "3rd Year (TY)",
    status: "ACTIVE",
    validUntil: "2026-12-31",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
  },
  {
    prn: "12410204",
    name: "Ananya Kulkarni",
    branch: "AI & Data Science",
    year: "2nd Year (SY)",
    status: "ACTIVE",
    validUntil: "2026-12-31",
    photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150"
  },
  {
    prn: "12410309",
    name: "Rohan Joshi",
    branch: "Electronics & Telecomm.",
    year: "4th Year (Final Year)",
    status: "SUSPENDED",
    validUntil: "2026-12-31",
    photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150"
  }
];

let entryLogs = [
  {
    id: 1,
    prn: "12410101",
    name: "Aarav Sharma",
    gate: "VIT Main Gate (Bibwewadi)",
    status: "ALLOWED",
    method: "BIOMETRIC_CAMERA",
    timestamp: new Date().toLocaleTimeString()
  }
];

// Helper: Generate HMAC Hash
function generateHmac(prn, windowTimestamp) {
  return crypto
    .createHmac('sha256', HMAC_SECRET_KEY)
    .update(`${prn}_${windowTimestamp}`)
    .digest('hex')
    .substring(0, 8);
}

// API ENDPOINTS

// 1. Register New VIT Student
app.post('/api/student/register', (req, res) => {
  const { prn, name, branch, year, photoUrl } = req.body;

  if (!prn || !name || !branch || !year) {
    return res.status(400).json({ success: false, error: 'Missing required student fields' });
  }

  const existing = studentsDB.find(s => s.prn === prn.toUpperCase());
  if (existing) {
    return res.status(400).json({ success: false, error: 'PRN already registered' });
  }

  const newStudent = {
    prn: prn.toUpperCase(),
    name,
    branch,
    year,
    status: 'ACTIVE',
    validUntil: '2026-12-31',
    photoUrl: photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
  };

  studentsDB.unshift(newStudent);

  res.json({
    success: true,
    message: 'VIT Student registered successfully',
    student: newStudent
  });
});

// 2. Camera Biometric Verification Endpoint
app.post('/api/verify/biometric', (req, res) => {
  const { prn, gateName } = req.body;
  const student = studentsDB.find(s => s.prn === prn.toUpperCase());

  if (!student) {
    return res.json({
      success: false,
      status: 'DENIED',
      reason: 'UNRECOGNIZED_FACE',
      message: 'Unrecognized Facial Identity'
    });
  }

  if (student.status !== 'ACTIVE') {
    const logEntry = {
      id: entryLogs.length + 1,
      prn: student.prn,
      name: student.name,
      gate: gateName || 'VIT Main Gate (Bibwewadi)',
      status: 'DENIED',
      method: 'BIOMETRIC_CAMERA',
      timestamp: new Date().toLocaleTimeString()
    };
    entryLogs.unshift(logEntry);

    return res.json({
      success: false,
      status: 'DENIED',
      reason: 'ACCOUNT_SUSPENDED',
      message: 'Access Suspended by HOD',
      student: student
    });
  }

  const logEntry = {
    id: entryLogs.length + 1,
    prn: student.prn,
    name: student.name,
    gate: gateName || 'VIT Main Gate (Bibwewadi)',
    status: 'ALLOWED',
    method: 'BIOMETRIC_CAMERA',
    timestamp: new Date().toLocaleTimeString()
  };
  entryLogs.unshift(logEntry);

  return res.json({
    success: true,
    status: 'ALLOWED',
    message: 'Identity Verified & Access Granted',
    student: student
  });
});

// 3. Admin - Get All Students & Logs
app.get('/api/admin/dashboard', (req, res) => {
  res.json({
    success: true,
    students: studentsDB,
    logs: entryLogs,
    stats: {
      totalStudents: studentsDB.length,
      activeStudents: studentsDB.filter(s => s.status === 'ACTIVE').length,
      suspendedStudents: studentsDB.filter(s => s.status === 'SUSPENDED').length,
      totalEntriesToday: entryLogs.filter(l => l.status === 'ALLOWED').length
    }
  });
});

// 4. Admin - Toggle Access Revocation Status
app.post('/api/admin/toggle-status', (req, res) => {
  const { prn } = req.body;
  const student = studentsDB.find(s => s.prn === prn);

  if (!student) {
    return res.status(404).json({ success: false, error: 'Student not found' });
  }

  student.status = student.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';

  res.json({
    success: true,
    message: `Student status updated to ${student.status}`,
    student: student
  });
});

// 5. Admin - Delete Student Record
app.post('/api/admin/delete-student', (req, res) => {
  const { prn } = req.body;
  studentsDB = studentsDB.filter(s => s.prn !== prn);
  res.json({ success: true, message: 'Student deleted successfully' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 VIT Pune Biometric Identity Server running on http://localhost:${PORT}`);
});