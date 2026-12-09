// ==========================================================================
// VISHWAKARMA INSTITUTE OF TECHNOLOGY, PUNE (VIT PUNE)
// BIOMETRIC IDENTITY & CAMPUS ACCESS SYSTEM - REACT 18 APPLICATION
// ==========================================================================

const { useState, useEffect, useRef } = React;

function App() {
  const [activeRole, setActiveRole] = useState('student'); // 'student' | 'admin' | 'guard'
  
  // VIT Pune Student Master Database
  const [students, setStudents] = useState([
    {
      prn: "12410101",
      name: "Aarav Sharma",
      branch: "Computer Engineering",
      year: "3rd Year (TY)",
      status: "ACTIVE",
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
    },
    {
      prn: "12410204",
      name: "Ananya Kulkarni",
      branch: "AI & Data Science",
      year: "2nd Year (SY)",
      status: "ACTIVE",
      photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150"
    },
    {
      prn: "12410309",
      name: "Rohan Joshi",
      branch: "Electronics & Telecomm.",
      year: "4th Year (Final Year)",
      status: "SUSPENDED",
      photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150"
    }
  ]);

  const [logs, setLogs] = useState([
    {
      id: 1,
      prn: "12410101",
      name: "Aarav Sharma",
      gate: "VIT Main Gate (Bibwewadi)",
      status: "ALLOWED",
      method: "BIOMETRIC_CAMERA",
      timestamp: "09:15:22 AM"
    }
  ]);

  const [currentStudent, setCurrentStudent] = useState(students[0]);

  // Register Student Handler
  const handleRegisterStudent = (newStudent) => {
    setStudents(prev => [newStudent, ...prev]);
    setCurrentStudent(newStudent);
    alert(`Success! Student ${newStudent.name} registered under VIT Pune PRN ${newStudent.prn}.`);
  };

  // Toggle Access Revocation Status Handler (HOD Action)
  const handleToggleStatus = (prn) => {
    setStudents(prev => prev.map(s => {
      if (s.prn === prn) {
        const nextStatus = s.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
        return { ...s, status: nextStatus };
      }
      return s;
    }));
  };

  // Delete Student Handler
  const handleDeleteStudent = (prn) => {
    if (confirm(`Are you sure you want to delete student record for PRN ${prn}?`)) {
      setStudents(prev => prev.filter(s => s.prn !== prn));
    }
  };

  // Add Gate Scan Log
  const handleAddLog = (newLog) => {
    setLogs(prev => [newLog, ...prev]);
  };

  return (
    <div>
      {/* OFFICIAL VIT PUNE COLLEGE BANNER */}
      <div className="college-banner-bar">
        <div className="college-banner-text">
          <span>🏛️ VISHWAKARMA INSTITUTE OF TECHNOLOGY, PUNE (VIT PUNE)</span>
          <span className="sppu-tag">Autonomous • Affiliated to SPPU</span>
        </div>
        <div>
          <span>Bibwewadi Campus, Pune - 411037</span>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="app-nav">
        <div className="logo">
          <img src="vit_logo.svg" alt="VIT Pune Logo" className="vit-logo-img" />
          <div className="brand-title">
            <span>VIT PUNE DIGITAL SECURE ID</span>
            <small>Biometric & Identity System</small>
          </div>
        </div>

        <div className="role-selector">
          <button 
            className={`role-btn ${activeRole === 'student' ? 'active' : ''}`}
            onClick={() => setActiveRole('student')}
          >
            📱 Student Portal
          </button>
          <button 
            className={`role-btn ${activeRole === 'admin' ? 'active' : ''}`}
            onClick={() => setActiveRole('admin')}
          >
            🖥️ HOD Admin Control
          </button>
          <button 
            className={`role-btn ${activeRole === 'guard' ? 'active' : ''}`}
            onClick={() => setActiveRole('guard')}
          >
            👮 Camera Gate Scanner
          </button>
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <main className="main-container">
        {activeRole === 'student' && (
          <StudentPortal 
            student={currentStudent} 
            onRegister={handleRegisterStudent} 
          />
        )}

        {activeRole === 'admin' && (
          <HODAdminPortal 
            students={students} 
            logs={logs} 
            onToggleStatus={handleToggleStatus} 
            onDeleteStudent={handleDeleteStudent}
          />
        )}

        {activeRole === 'guard' && (
          <CameraGateScanner 
            students={students} 
            onAddLog={handleAddLog} 
          />
        )}
      </main>
    </div>
  );
}

// ==========================================================================
// 1. STUDENT PORTAL COMPONENT
// ==========================================================================
function StudentPortal({ student, onRegister }) {
  const [prn, setPrn] = useState('');
  const [name, setName] = useState('');
  const [branch, setBranch] = useState('Computer Engineering');
  const [year, setYear] = useState('1st Year (FY)');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150');
  const [countdown, setCountdown] = useState(30);

  // Dynamic QR Refresh Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => (prev <= 1 ? 30 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prn || !name) {
      alert('Please fill in PRN and Student Name');
      return;
    }
    onRegister({
      prn: prn.toUpperCase(),
      name,
      branch,
      year,
      status: 'ACTIVE',
      photoUrl
    });
    setPrn('');
    setName('');
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="view-section active">
      <div className="student-portal-grid">
        
        {/* STUDENT REGISTRATION FORM */}
        <div className="card-box">
          <h3>📝 VIT Pune Student Registration</h3>
          <p className="sub-text">Enroll student details and facial photo into the VIT Pune Biometric Identity Database.</p>

          <form onSubmit={handleSubmit} className="form-grid">
            <div className="form-group">
              <label>VIT PRN / GR Number</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. 12410501" 
                value={prn} 
                onChange={(e) => setPrn(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Full Student Name</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Ananya Kulkarni" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Department / Branch</label>
              <select className="form-input" value={branch} onChange={(e) => setBranch(e.target.value)}>
                <option>Computer Engineering</option>
                <option>AI & Data Science</option>
                <option>Information Technology</option>
                <option>Electronics & Telecomm.</option>
                <option>Chemical Engineering</option>
                <option>Mechanical Engineering</option>
                <option>Instrumentation & Control</option>
                <option>Civil Engineering</option>
              </select>
            </div>

            <div className="form-group">
              <label>Current Year of Study</label>
              <select className="form-input" value={year} onChange={(e) => setYear(e.target.value)}>
                <option>1st Year (FY)</option>
                <option>2nd Year (SY)</option>
                <option>3rd Year (TY)</option>
                <option>4th Year (Final Year)</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>Biometric Reference Photo</label>
              <div className="photo-preview-box">
                <img src={photoUrl} alt="Preview" className="preview-img" />
                <div>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="form-input" />
                  <small style={{ display: 'block', color: '#94a3b8', marginTop: '4px' }}>Clear front-facing picture required for camera biometric match.</small>
                </div>
              </div>
            </div>

            <div className="form-group full-width">
              <button type="submit" className="btn-primary">Register VIT Student Identity</button>
            </div>
          </form>
        </div>

        {/* DIGITAL ID PASSPORT DISPLAY */}
        <div>
          <div className="student-id-card">
            <div className="card-header">
              <div className="uni-branding-box">
                <img src="vit_logo.svg" alt="VIT Logo" className="card-vit-logo" />
                <div className="uni-name">
                  VISHWAKARMA INSTITUTE OF TECHNOLOGY
                  <small>BIBWEWADI, PUNE</small>
                </div>
              </div>
              <span className={`status-pill ${student.status.toLowerCase()}`}>
                {student.status === 'ACTIVE' ? 'ACTIVE PASSPORT' : 'REVOKED / SUSPENDED'}
              </span>
            </div>

            <div className="student-profile">
              <img src={student.photoUrl} alt={student.name} className="profile-img" />
              <div className="profile-details">
                <h2>{student.name}</h2>
                <p className="prn-tag">PRN: {student.prn}</p>
                <p className="dept-text">{student.branch}</p>
                <span className="year-badge">{student.year}</span>
              </div>
            </div>

            <div className="qr-container-box">
              <div className="qr-placeholder">🔒 Encrypted Biometric Passport & Dynamic Token</div>
              <div className="timer-bar-wrapper">
                <div className="timer-progress" style={{ width: `${(countdown / 30) * 100}%` }}></div>
              </div>
              <div className="timer-text">
                ⏱️ Dynamic Pass Refreshing in: <strong>{countdown}s</strong>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ==========================================================================
// 2. HOD / COLLEGE ADMIN PORTAL COMPONENT
// ==========================================================================
function HODAdminPortal({ students, logs, onToggleStatus, onDeleteStudent }) {
  const [selectedBranch, setSelectedBranch] = useState('ALL');
  const [selectedYear, setSelectedYear] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter(s => {
    const matchesBranch = selectedBranch === 'ALL' || s.branch.includes(selectedBranch);
    const matchesYear = selectedYear === 'ALL' || s.year.includes(selectedYear);
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.prn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBranch && matchesYear && matchesSearch;
  });

  const activeCount = students.filter(s => s.status === 'ACTIVE').length;
  const suspendedCount = students.filter(s => s.status === 'SUSPENDED').length;

  return (
    <div className="view-section active">
      {/* STATS OVERVIEW */}
      <div className="stats-grid">
        <div className="stat-card">
          <label>Total VIT Enrolled</label>
          <h3>{students.length}</h3>
        </div>
        <div className="stat-card success">
          <label>Active Identity Passes</label>
          <h3>{activeCount}</h3>
        </div>
        <div className="stat-card danger">
          <label>Suspended / Revoked</label>
          <h3>{suspendedCount}</h3>
        </div>
        <div className="stat-card info">
          <label>Gate Entries Today</label>
          <h3>{logs.length}</h3>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="admin-filter-bar">
        <div className="form-group" style={{ flex: 1 }}>
          <label>Search Student Name / PRN</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="Search PRN or Name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Filter by Department</label>
          <select className="form-input" value={selectedBranch} onChange={(e) => setSelectedBranch(e.target.value)}>
            <option value="ALL">All Departments</option>
            <option value="Computer">Computer Engg.</option>
            <option value="AI & Data Science">AI & Data Science</option>
            <option value="Information">Information Tech.</option>
            <option value="Electronics">Electronics & Comm.</option>
            <option value="Chemical">Chemical Engg.</option>
            <option value="Mechanical">Mechanical Engg.</option>
            <option value="Civil">Civil Engg.</option>
          </select>
        </div>

        <div className="form-group">
          <label>Filter by Year</label>
          <select className="form-input" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
            <option value="ALL">All Years</option>
            <option value="1st">1st Year (FY)</option>
            <option value="2nd">2nd Year (SY)</option>
            <option value="3rd">3rd Year (TY)</option>
            <option value="4th">4th Year (Final Year)</option>
          </select>
        </div>
      </div>

      {/* PANELS GRID */}
      <div className="admin-panels-grid">
        {/* DIRECTORY TABLE */}
        <div className="panel-box">
          <h3>👥 VIT Pune HOD Identity Directory ({filteredStudents.length})</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>PRN / GR No</th>
                <th>Department</th>
                <th>Year</th>
                <th>Access Status</th>
                <th>HOD Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(s => (
                <tr key={s.prn}>
                  <td>
                    <div className="table-user">
                      <img src={s.photoUrl} alt={s.name} className="table-img" />
                      <strong>{s.name}</strong>
                    </div>
                  </td>
                  <td><code>{s.prn}</code></td>
                  <td>{s.branch}</td>
                  <td>{s.year}</td>
                  <td>
                    <span className={`status-pill ${s.status.toLowerCase()}`}>
                      {s.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      className={`btn-action-sm ${s.status === 'ACTIVE' ? 'suspend' : 'activate'}`}
                      onClick={() => onToggleStatus(s.prn)}
                    >
                      {s.status === 'ACTIVE' ? 'Suspend Access' : 'Activate Pass'}
                    </button>
                    <button 
                      className="btn-action-sm suspend"
                      style={{ background: '#64748b' }}
                      onClick={() => onDeleteStudent(s.prn)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* LIVE ENTRY LOG STREAM */}
        <div className="panel-box">
          <h3>📡 VIT Main Gate Scan Stream</h3>
          <ul className="activity-logs">
            {logs.map(l => (
              <li key={l.id} className={`log-item ${l.status === 'DENIED' ? 'denied' : ''}`}>
                <div>
                  <strong>{l.name}</strong> <small>({l.prn})</small>
                  <br />
                  <span style={{ color: '#94a3b8' }}>{l.gate} • {l.timestamp}</span>
                </div>
                <span className={`status-pill ${l.status === 'ALLOWED' ? 'active' : 'suspended'}`}>
                  {l.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ==========================================================================
// 3. PHONE CAMERA BIOMETRIC GATE SCANNER COMPONENT
// ==========================================================================
function CameraGateScanner({ students, onAddLog }) {
  const videoRef = useRef(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  useEffect(() => {
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.warn('Camera permission denied or unavailable, showing demo simulation mode.');
      }
    }
    setupCamera();
  }, []);

  const handleSimulateFaceScan = () => {
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setIsScanning(false);
      const randomStudent = students[Math.floor(Math.random() * students.length)];

      if (randomStudent) {
        const isAllowed = randomStudent.status === 'ACTIVE';
        const result = {
          success: isAllowed,
          student: randomStudent,
          reason: isAllowed ? 'FACE_MATCH_SUCCESS' : 'ACCOUNT_SUSPENDED',
          message: isAllowed ? 'Biometric Face Match Verified' : 'Access Suspended by VIT HOD'
        };

        setScanResult(result);

        onAddLog({
          id: Date.now(),
          prn: randomStudent.prn,
          name: randomStudent.name,
          gate: "VIT Main Gate (Bibwewadi)",
          status: isAllowed ? "ALLOWED" : "DENIED",
          method: "BIOMETRIC_CAMERA",
          timestamp: new Date().toLocaleTimeString()
        });
      }
    }, 1500);
  };

  return (
    <div className="view-section active">
      <div className="scanner-card">
        <h2>👮 VIT Pune Gate Camera Scanner</h2>
        <p className="sub-text">Point Phone Camera at Student Face for Instant Biometric Verification</p>

        {/* CAMERA VIEWPORT */}
        <div className="camera-viewport">
          <video ref={videoRef} autoPlay playsInline muted></video>
          <div className="scan-laser-line"></div>
          <div className="face-mesh-target"></div>

          {/* SCAN RESULT OVERLAY */}
          {scanResult && (
            <div className="scan-result-overlay">
              <div className="result-icon">{scanResult.success ? '🟢' : '🔴'}</div>
              <h1 style={{ color: scanResult.success ? '#10b981' : '#ef4444' }}>
                {scanResult.success ? 'ENTRY ALLOWED' : 'ENTRY DENIED'}
              </h1>
              <p style={{ marginTop: '8px', fontSize: '17px', fontWeight: '800', color: '#ffffff' }}>
                {scanResult.student.name} ({scanResult.student.prn})
              </p>
              <p style={{ fontSize: '13px', color: '#38bdf8', marginTop: '2px', fontWeight: '600' }}>
                {scanResult.student.branch} • {scanResult.student.year}
              </p>

              <button 
                className="btn-primary" 
                style={{ marginTop: '20px', width: 'auto', padding: '8px 24px' }}
                onClick={() => setScanResult(null)}
              >
                Scan Next Student
              </button>
            </div>
          )}
        </div>

        <button 
          className="btn-primary" 
          disabled={isScanning} 
          onClick={handleSimulateFaceScan}
        >
          {isScanning ? '🔍 Matching Facial Features...' : '📸 Trigger Face Biometric Scan'}
        </button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);