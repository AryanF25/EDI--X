# 🛡️ CAMPUS IDENTITY & PHONE CAMERA BIOMETRIC VERIFICATION SYSTEM

## 📌 Project Overview
A complete **React.js & Node.js** web application for campus security, identity authentication, and camera-only biometric face verification.

---

## 👥 Team Role Division (4-Member Team)

| Team Member | Role | Key Responsibilities |
|---|---|---|
| **Member 1** | **Frontend UI/UX** | Student Registration Form, Digital ID Card, Glassmorphic CSS Styling |
| **Member 2** | **AI & Biometrics** | WebRTC Camera Stream, Face Mesh Scanning, Biometric Vector Match Engine |
| **Member 3** | **Backend Engineer** | Node.js Express API, REST Routes (`server.js`), Data Streams |
| **Member 4** | **Database & Security** | Student DB Schema, Access Revocation (`ACTIVE`/`SUSPENDED`), Audit Logs |

---

## 🚀 How to Run the Project (Step-by-Step)

### Option A: Standard Server Run
1. Open Command Prompt in project folder:
   ```cmd
   cd "C:\Users\Aryan\OneDrive\Desktop\Edi-x group"
   ```
2. Start the server:
   ```cmd
   node server.js
   ```
3. Open browser at: **http://localhost:3000**

### Option B: Double-Click Direct Run
- Go to folder `C:\Users\Aryan\OneDrive\Desktop\Edi-x group` in File Explorer and double-click **`index.html`**!

---

## 💻 Key Application Modules

### 1. 📱 Student Portal
- **Registration**: Student PRN No, Full Name, Branch Dropdown, Year Dropdown (1st to 4th Year), and Reference Photo Upload.
- **Digital Passport**: Displays active status badge, student profile details, and refreshing 30-second security timer.

### 2. 🖥️ HOD / College Admin Control Panel
- **Department Overview**: Analytics counters for Total Enrolled, Active Passes, Suspended Count, and Today's Entries.
- **Directory Filters**: Filter by **Branch** (Computer, IT, ENTC, Mech, Civil) and **Year** (1st, 2nd, 3rd, 4th Year).
- **Access Control**: HOD can click **Suspend Access** or **Activate Pass** to instantly revoke or grant entry rights.
- **Audit Logs**: Live stream of gate verification attempts.

### 3. 👮 Phone Camera Biometric Gate Scanner
- **Camera Viewport**: Real-time camera feed with scanning laser line and face mesh target overlay.
- **Biometric Verification**: Single-click face match engine verifying student against enrolled photo database.
- **Instant Result Overlay**: Displays large 🟢 **ENTRY ALLOWED** or 🔴 **ENTRY DENIED** banner.

---

## 📁 Project Source Files
- `index.html` - React 18 browser entry point.
- `app.js` - Complete React application components.
- `style.css` - Dark-mode Glassmorphism design system.
- `server.js` - Express backend server.
- `package.json` - Project configuration & dependencies.
