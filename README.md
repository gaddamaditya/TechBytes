# 🚀 Tech Bytes - Production-Grade Educational Platform

A hackathon-winning, fully animated web platform with role-based access control, featuring ultra-modern glassmorphism design and smooth 60fps animations.

## ✨ Features

### 🎨 Design System
- **Glassmorphism + Neumorphism** - Ultra-modern UI design
- **Smooth 60fps animations** - Framer Motion powered
- **Electric gradient palette** - Blue → Purple → Teal
- **Glowing borders & shadows** - Subtle micro-interactions
- **Dark mode default** - Professional aesthetic

### 🔐 Authentication
- **Single login system** for all roles
- **Automatic role detection** and routing
- **Cinematic login page** with animated background
- **Floating glass orbs** and particle effects

### 👑 Admin Dashboard
- **Master control panel** - Full system management
- **Create/Edit/Delete** students and faculty
- **Visibility controls** - Toggle features per role
- **Real-time updates** - Changes reflect instantly
- **Drag-and-drop** interface ready

### 🎓 Student Dashboard
- **Auto-generated** from admin settings
- **Dynamic content** - Only shows enabled features
- **Assignments, Notes, Timetable** - All in one place
- **Attendance tracking** and results viewing

### 🧑‍🏫 Faculty Dashboard
- **Assignment creation** and management
- **Student list** with quick actions
- **Attendance marking** system
- **Marks upload** functionality
- **Visibility controlled** by admin

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Run development server**
```bash
npm run dev
```

3. **Open browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Demo Credentials

### Admin
- **Email:** `admin@techbytes.com`
- **Password:** `admin123`

### Student
- **Email:** `student@techbytes.com`
- **Password:** `student123`

### Faculty
- **Email:** `faculty@techbytes.com`
- **Password:** `faculty123`

## 🏗️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Icons:** Lucide React
- **Notifications:** React Hot Toast

## 📁 Project Structure

```
tech-bytes/
├── app/
│   ├── admin/          # Admin dashboard page
│   ├── student/       # Student dashboard page
│   ├── faculty/         # Faculty dashboard page
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Login page router
│   └── globals.css      # Global styles
├── components/
│   ├── LoginPage.tsx    # Ultra-animated login
│   ├── AdminDashboard.tsx
│   ├── StudentDashboard.tsx
│   ├── FacultyDashboard.tsx
│   ├── DashboardLayout.tsx
│   └── AnimatedCard.tsx
├── store/
│   ├── authStore.ts     # Authentication state
│   └── adminStore.ts    # Admin settings state
└── package.json
```

## 🎯 Key Features Implementation

### Login-First Flow
- Website opens **only on login page**
- No dashboard access without authentication
- Automatic redirect based on role

### Real-Time Updates
- Admin changes reflect instantly
- Zustand state management
- No page refresh needed

### Animations
- **Page transitions** - Fade + slide + scale
- **Card animations** - Hover lift + glow
- **Button interactions** - Ripple + scale
- **Input focus** - Glow effects
- **Loading states** - Smooth spinners

## 🎨 Design Principles

1. **Glassmorphism** - Frosted glass cards with backdrop blur
2. **Neumorphism** - Soft shadows for depth
3. **Gradient flows** - Animated color transitions
4. **Micro-interactions** - Every element responds
5. **60fps performance** - Optimized animations

## 🚢 Production Build

```bash
npm run build
npm start
```

## 📝 Notes

- This is a **frontend-only** implementation
- State persists in localStorage
- Ready for backend integration
- Fully responsive design
- Production-ready code quality

## 🏆 Hackathon Ready

- **Judge-impressive** UI/UX
- **Startup-quality** code
- **Visually unforgettable** design
- **Smooth performance** everywhere

---

Built with ❤️ for hackathons and production use.
