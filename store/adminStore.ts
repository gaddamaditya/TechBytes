import { create } from 'zustand';

export interface Student {
  id: string;
  name: string;
  email: string;
  enrollment: string;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
}

export interface VisibilitySettings {
  assignments: boolean;
  notes: boolean;
  timetable: boolean;
  announcements: boolean;
  attendance: boolean;
  results: boolean;
}

interface AdminState {
  students: Student[];
  faculty: Faculty[];
  studentVisibility: VisibilitySettings;
  facultyVisibility: VisibilitySettings;
  
  // Actions
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, student: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  
  addFaculty: (faculty: Omit<Faculty, 'id'>) => void;
  updateFaculty: (id: string, faculty: Partial<Faculty>) => void;
  deleteFaculty: (id: string) => void;
  
  updateStudentVisibility: (settings: Partial<VisibilitySettings>) => void;
  updateFacultyVisibility: (settings: Partial<VisibilitySettings>) => void;
}

export const useAdminStore = create<AdminState>((set) => ({
  students: [
    { id: '1', name: 'John Doe', email: 'john@techbytes.com', enrollment: 'EN2024001' },
    { id: '2', name: 'Jane Smith', email: 'jane@techbytes.com', enrollment: 'EN2024002' },
  ],
  faculty: [
    { id: '1', name: 'Dr. Sarah Johnson', email: 'sarah@techbytes.com', department: 'Computer Science' },
    { id: '2', name: 'Prof. Michael Brown', email: 'michael@techbytes.com', department: 'Mathematics' },
  ],
  studentVisibility: {
    assignments: true,
    notes: true,
    timetable: true,
    announcements: true,
    attendance: true,
    results: true,
  },
  facultyVisibility: {
    assignments: true,
    notes: true,
    timetable: true,
    announcements: true,
    attendance: true,
    results: true,
  },
  
  addStudent: (student) => {
    set((state) => ({
      students: [...state.students, { ...student, id: Date.now().toString() }],
    }));
  },
  
  updateStudent: (id, student) => {
    set((state) => ({
      students: state.students.map((s) => (s.id === id ? { ...s, ...student } : s)),
    }));
  },
  
  deleteStudent: (id) => {
    set((state) => ({
      students: state.students.filter((s) => s.id !== id),
    }));
  },
  
  addFaculty: (faculty) => {
    set((state) => ({
      faculty: [...state.faculty, { ...faculty, id: Date.now().toString() }],
    }));
  },
  
  updateFaculty: (id, faculty) => {
    set((state) => ({
      faculty: state.faculty.map((f) => (f.id === id ? { ...f, ...faculty } : f)),
    }));
  },
  
  deleteFaculty: (id) => {
    set((state) => ({
      faculty: state.faculty.filter((f) => f.id !== id),
    }));
  },
  
  updateStudentVisibility: (settings) => {
    set((state) => ({
      studentVisibility: { ...state.studentVisibility, ...settings },
    }));
  },
  
  updateFacultyVisibility: (settings) => {
    set((state) => ({
      facultyVisibility: { ...state.facultyVisibility, ...settings },
    }));
  },
}));
