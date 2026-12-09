# 🛡️ VIT Pune - Campus Identity & Phone Camera Biometric Verification System

![VIT Pune Biometric System Banner](https://img.shields.io/badge/VIT%20Pune-Biometric%20Access%20System-0066B3?style=for-the-badge&logo=shield)
![React](https://img.shields.io/badge/Frontend-React%2018-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Backend-Node.js%20Express-339933?style=for-the-badge&logo=nodedotjs)
![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?style=for-the-badge&logo=mysql)

An autonomous **AI-powered Phone Camera Biometric Identity & Access Control System** designed for **Vishwakarma Institute of Technology, Pune (VIT Pune)**. The system provides contactless, fast, and anti-spoofing facial identity verification for campus gate access, library clearance, and hostel security.

---

## 📌 Problem Statement & Solution

Traditional physical ID cards and app-based static QR codes suffer from:
- ❌ **Proxy Entries**: Students sharing cards or WhatsApp QR screenshots with non-registered friends.
- ❌ **Queue Bottlenecks**: Long gate waiting lines during morning peak hours (8:30 AM – 9:00 AM).
- ❌ **Card Loss & Replacements**: Physical card damage and replacement delays.

### ✅ The Biometric Solution:
This system uses **WebRTC Phone/Web Cameras** for sub-second 100% contactless face recognition, verifying live face landmarks against registered student facial embeddings in the database while giving HODs real-time access revocation controls.

---

## 🌟 Key Modules & Features

### 1. 📱 **Student Registration & Digital ID Passport Portal**
- **Student Data Enrollment**: PRN / GR Number, Full Name, Department Branch (CS, AI&DS, IT, ENTC, Mech, Civil, Chem, Instru), and Year of Study (1st to 4th Year).
- **Biometric Photo Capture**: Upload or snap front-facing reference photo for facial descriptor generation.
- **Dynamic Digital ID Pass**: Displays official status pill (`ACTIVE` / `SUSPENDED`) and dynamic refresh countdown timer.

### 2. 🖥️ **HOD / College Admin Control Panel**
- **Department Overview Analytics**: Real-time stats cards (Total Enrolled, Active Passes, Suspended Count, Today's Gate Entries).
- **Directory Filtering**: Filter student records by **Branch**, **Year**, or **Search Query (PRN / Name)**.
- **Instant Revocation Control**: HOD can click **"Suspend Access"** or **"Activate Pass"** to instantly lock or restore entry rights across all gates.
- **Live Audit Log Stream**: Real-time activity log of gate verification attempts.

### 3. 👮 **Phone Camera Biometric Gate Scanner**
- **Live WebRTC Camera Stream**: Camera viewport with scanning laser line and face mesh target overlay.
- **Face Biometric Engine**: Matches live camera frame against enrolled student photos.
- **Instant Visual Overlay**: Displays 🟢 **ENTRY ALLOWED** or 🔴 **ENTRY DENIED** modal banner with student photo, Name, PRN, Branch, and Year.

---

## 👥 Project Team & Task Division (4-Member Team)

| Team Member | Assigned Module | Responsibilities |
|---|---|---|
| **Member 1** | **Frontend UI/UX Lead** | Student Registration Form, Digital ID Card, Glassmorphism CSS System |
| **Member 2** | **AI & Biometrics Lead** | WebRTC Camera API, Face Mesh Tracking, Facial Vector Engine |
| **Member 3** | **Backend API Lead** | Node.js Express API Server, REST Endpoints (`server.js`), Log Streams |
| **Member 4** | **Database & Security Lead** | MySQL Database Schema, Access Revocation Logic, Biometric Privacy |

---

## 🛠️ Technology Stack

- **Frontend**: React.js 18, HTML5 WebRTC API, Vanilla CSS3 (Dark Glassmorphic UI)
- **Backend**: Node.js, Express.js API Framework
- **Database**: MySQL / SQLite (Relational Student Schema & Log Store)
- **Security**: HMAC SHA-256 Dynamic Tokens, Biometric Feature Vectors

---

## 🚀 Installation & Setup Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- Web Browser (Google Chrome / Microsoft Edge)

### 2. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/vit-pune-biometric.git
cd vit-pune-biometric
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Application
```bash
node server.js
```

### 5. Access the Web App
Open your browser and navigate to:
```
http://localhost:3000
```
*(Or double-click `index.html` to run static view directly).*

---

## 📄 License & Institutional Attribution

Developed for **Vishwakarma Institute of Technology, Pune (VIT Pune)**  
*Bibwewadi Campus, Pune - 411037, Maharashtra, India*
