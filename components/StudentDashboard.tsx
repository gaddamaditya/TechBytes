'use client';

import { useState } from 'react';
import { useAdminStore } from '@/store/adminStore';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import AnimatedCard from './AnimatedCard';
import { 
  FileText, Calendar, Bell, ClipboardCheck, Award, BookOpen,
  Menu, X, Play, Users, GraduationCap, ChevronRight, Download, Clock, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

type Section = 'dashboard' | 'assignments' | 'attendance' | 'notes' | 'timetable' | 'results' | 'announcements' | 'videos';

export default function StudentDashboard() {
  const { studentVisibility } = useAdminStore();
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<Section>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<{ course: string; video: any } | null>(null);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  // Sample data
  const assignments = [
    { id: 1, title: 'Python Basics Assignment', subject: 'Python Learning', dueDate: '2024-01-20', status: 'Pending', description: 'Complete exercises on variables, data types, and basic operations' },
    { id: 2, title: 'Python Functions & Modules', subject: 'Python Learning', dueDate: '2024-01-25', status: 'Pending', description: 'Create custom functions and modules for data processing' },
    { id: 3, title: 'React Frontend Project', subject: 'Full Stack Development', dueDate: '2024-01-22', status: 'Pending', description: 'Build a responsive frontend using React and Tailwind CSS' },
    { id: 4, title: 'Node.js Backend API', subject: 'Full Stack Development', dueDate: '2024-01-28', status: 'Pending', description: 'Create RESTful API using Node.js and Express' },
    { id: 5, title: 'Database Schema Design', subject: 'DBMS', dueDate: '2024-01-24', status: 'Submitted', description: 'Design normalized database schema for e-commerce platform' },
    { id: 6, title: 'SQL Queries Practice', subject: 'DBMS', dueDate: '2024-01-26', status: 'Pending', description: 'Write complex SQL queries for data retrieval and manipulation' },
    { id: 7, title: 'Algorithm Implementation', subject: 'Coding Skills-II', dueDate: '2024-01-23', status: 'Pending', description: 'Implement sorting and searching algorithms' },
    { id: 8, title: 'Problem Solving Challenge', subject: 'Coding Skills-II', dueDate: '2024-01-27', status: 'Pending', description: 'Solve 10 coding problems on HackerRank' },
    { id: 9, title: 'Probability Distributions', subject: 'Probability and Statistics', dueDate: '2024-01-21', status: 'Submitted', description: 'Solve problems on normal, binomial, and Poisson distributions' },
    { id: 10, title: 'Statistical Analysis Report', subject: 'Probability and Statistics', dueDate: '2024-01-29', status: 'Pending', description: 'Perform statistical analysis on given dataset' },
  ];

  const attendance = {
    overall: 87,
    totalClasses: 150,
    present: 131,
    absent: 19,
    subjects: [
      { subject: 'Python Learning', present: 28, total: 30, percentage: 93 },
      { subject: 'Full Stack Development', present: 26, total: 30, percentage: 87 },
      { subject: 'DBMS', present: 27, total: 30, percentage: 90 },
      { subject: 'Coding Skills-II', present: 25, total: 30, percentage: 83 },
      { subject: 'Probability and Statistics', present: 25, total: 30, percentage: 83 },
    ]
  };

  const courses: Record<string, Record<string, Array<{ id: number; title: string; type: string; size: string; url: string }>>> = {
    'CSE': {
      'Python Learning': [
        { id: 1, title: 'Python Basics and Syntax', type: 'PDF', size: '3.2 MB', url: '/notes/python-basics.pdf' },
        { id: 2, title: 'Python Data Structures', type: 'PDF', size: '2.8 MB', url: '/notes/python-datastructures.pdf' },
        { id: 3, title: 'Python Functions and Modules', type: 'PDF', size: '3.5 MB', url: '/notes/python-functions.pdf' },
        { id: 4, title: 'Object-Oriented Programming in Python', type: 'PDF', size: '4.1 MB', url: '/notes/python-oop.pdf' },
      ],
      'Full Stack Development': [
        { id: 5, title: 'HTML5 and CSS3 Fundamentals', type: 'PDF', size: '2.5 MB', url: '/notes/html-css.pdf' },
        { id: 6, title: 'JavaScript ES6+ Complete Guide', type: 'PDF', size: '3.8 MB', url: '/notes/javascript.pdf' },
        { id: 7, title: 'React.js Tutorial', type: 'PDF', size: '4.5 MB', url: '/notes/react.pdf' },
        { id: 8, title: 'Node.js and Express.js', type: 'PDF', size: '3.9 MB', url: '/notes/nodejs.pdf' },
        { id: 9, title: 'MongoDB Database Guide', type: 'PDF', size: '2.7 MB', url: '/notes/mongodb.pdf' },
      ],
      'DBMS': [
        { id: 10, title: 'Database Design and Normalization', type: 'PDF', size: '3.1 MB', url: '/notes/dbms-design.pdf' },
        { id: 11, title: 'SQL Complete Reference', type: 'PDF', size: '4.2 MB', url: '/notes/sql.pdf' },
        { id: 12, title: 'Transaction Management', type: 'PDF', size: '2.9 MB', url: '/notes/transactions.pdf' },
        { id: 13, title: 'Indexing and Query Optimization', type: 'PDF', size: '3.4 MB', url: '/notes/indexing.pdf' },
      ],
      'Coding Skills-II': [
        { id: 14, title: 'Algorithm Design Techniques', type: 'PDF', size: '3.6 MB', url: '/notes/algorithms.pdf' },
        { id: 15, title: 'Data Structures Advanced', type: 'PDF', size: '4.0 MB', url: '/notes/dsa-advanced.pdf' },
        { id: 16, title: 'Dynamic Programming', type: 'PDF', size: '3.3 MB', url: '/notes/dp.pdf' },
        { id: 17, title: 'Graph Algorithms', type: 'PDF', size: '3.7 MB', url: '/notes/graphs.pdf' },
      ],
      'Probability and Statistics': [
        { id: 18, title: 'Probability Theory Basics', type: 'PDF', size: '2.6 MB', url: '/notes/probability.pdf' },
        { id: 19, title: 'Statistical Distributions', type: 'PDF', size: '3.0 MB', url: '/notes/distributions.pdf' },
        { id: 20, title: 'Hypothesis Testing', type: 'PDF', size: '2.8 MB', url: '/notes/hypothesis.pdf' },
        { id: 21, title: 'Regression Analysis', type: 'PDF', size: '3.2 MB', url: '/notes/regression.pdf' },
      ],
    },
  };

  const timetable = [
    { day: 'Monday', date: '2024-01-15', time: '09:00 AM - 10:30 AM', subject: 'Python Learning', room: 'Lab 101', instructor: 'Dr. Smith' },
    { day: 'Monday', date: '2024-01-15', time: '11:00 AM - 12:30 PM', subject: 'Full Stack Development', room: 'Lab 205', instructor: 'Prof. Johnson' },
    { day: 'Monday', date: '2024-01-15', time: '02:00 PM - 03:30 PM', subject: 'DBMS', room: 'Room 301', instructor: 'Dr. Williams' },
    { day: 'Tuesday', date: '2024-01-16', time: '09:00 AM - 10:30 AM', subject: 'Coding Skills-II', room: 'Lab 203', instructor: 'Prof. Brown' },
    { day: 'Tuesday', date: '2024-01-16', time: '11:00 AM - 12:30 PM', subject: 'Probability and Statistics', room: 'Room 402', instructor: 'Dr. Davis' },
    { day: 'Wednesday', date: '2024-01-17', time: '10:00 AM - 11:30 AM', subject: 'Python Learning', room: 'Lab 101', instructor: 'Dr. Smith' },
    { day: 'Wednesday', date: '2024-01-17', time: '02:00 PM - 03:30 PM', subject: 'Full Stack Development', room: 'Lab 205', instructor: 'Prof. Johnson' },
    { day: 'Thursday', date: '2024-01-18', time: '09:00 AM - 10:30 AM', subject: 'DBMS', room: 'Room 301', instructor: 'Dr. Williams' },
    { day: 'Thursday', date: '2024-01-18', time: '11:00 AM - 12:30 PM', subject: 'Coding Skills-II', room: 'Lab 203', instructor: 'Prof. Brown' },
    { day: 'Friday', date: '2024-01-19', time: '10:00 AM - 11:30 AM', subject: 'Probability and Statistics', room: 'Room 402', instructor: 'Dr. Davis' },
    { day: 'Friday', date: '2024-01-19', time: '02:00 PM - 03:30 PM', subject: 'Python Learning', room: 'Lab 101', instructor: 'Dr. Smith' },
  ];

  const results = {
    cgpa: 8.65,
    grade: 'A+',
    semester: 'Fall 2024',
    subjects: [
      { subject: 'C Programming', marks: 91, grade: 'A+', credits: 4 },
      { subject: 'DSA', marks: 88, grade: 'A', credits: 4 },
      { subject: 'Physics', marks: 85, grade: 'A', credits: 3 },
      { subject: 'Environmental Chemistry', marks: 87, grade: 'A', credits: 3 },
      { subject: 'Design and Analysis of Algorithm', marks: 89, grade: 'A+', credits: 4 },
    ],
    totalCredits: 18,
  };

  const announcements = [
    { id: 1, title: 'Tech Fest 2024 Registration Open', date: '2024-01-10', type: 'Fest', description: 'Annual tech fest registration starts from January 15th. Participate in coding competitions, hackathons, and tech talks.' },
    { id: 2, title: 'Hackathon: Code for Change', date: '2024-01-12', type: 'Hackathon', description: 'Join us for a 48-hour hackathon on January 25-27. Build innovative solutions for social problems. Prizes worth $10,000!' },
    { id: 3, title: 'Guest Lecture: AI in Modern World', date: '2024-01-14', type: 'Event', description: 'Renowned AI researcher Dr. Jane Doe will deliver a lecture on January 20th at 3 PM in the main auditorium.' },
    { id: 4, title: 'Cultural Fest: Spring Celebration', date: '2024-01-13', type: 'Fest', description: 'Annual cultural fest from February 1-3. Food stalls, music, dance, and fun activities!' },
  ];

  const videos = {
    'Python Learning': [
      { id: 1, title: 'Python Tutorial for Beginners', youtubeId: 'kqtD5dpn9C8', duration: '6:14:07', views: '18.5M' },
      { id: 2, title: 'Python Full Course', youtubeId: 'rfscVS0vtbw', duration: '4:26:52', views: '15.2M' },
      { id: 3, title: 'Python OOP Tutorial', youtubeId: 'JeznW_7DlB0', duration: '1:30:26', views: '2.1M' },
      { id: 4, title: 'Python Data Structures', youtubeId: 'pkYVOmU3MgA', duration: '1:15:30', views: '1.8M' },
    ],
    'Full Stack Development': [
      { id: 5, title: 'Full Stack Web Development Course', youtubeId: 'zJSY8tbf_ys', duration: '12:00:00', views: '5.2M' },
      { id: 6, title: 'React.js Full Course', youtubeId: 'bMknfKXIFA8', duration: '11:55:00', views: '8.5M' },
      { id: 7, title: 'Node.js Tutorial', youtubeId: 'TlB_eWDSMt4', duration: '3:53:00', views: '4.1M' },
      { id: 8, title: 'MongoDB Tutorial', youtubeId: 'ofme2o29ngU', duration: '1:20:00', views: '1.5M' },
    ],
    'DBMS': [
      { id: 9, title: 'Database Design Tutorial', youtubeId: 'ztHopE5Wnpc', duration: '1:25:00', views: '2.3M' },
      { id: 10, title: 'SQL Tutorial for Beginners', youtubeId: 'HXV3zeQKqGY', duration: '4:20:00', views: '12.8M' },
      { id: 11, title: 'Normalization in DBMS', youtubeId: 'GFQaEYEc8_8', duration: '45:30', views: '850K' },
      { id: 12, title: 'Transaction Management', youtubeId: 'e6E1k4vB0FU', duration: '38:20', views: '620K' },
    ],
    'Coding Skills-II': [
      { id: 13, title: 'Data Structures and Algorithms', youtubeId: '8hly31xKli0', duration: '15:30:00', views: '3.2M' },
      { id: 14, title: 'Dynamic Programming', youtubeId: 'oBt53YbR9Kk', duration: '5:10:00', views: '1.2M' },
      { id: 15, title: 'Graph Algorithms', youtubeId: '09_LlHjoEiY', duration: '2:15:00', views: '950K' },
      { id: 16, title: 'Problem Solving Techniques', youtubeId: 'uQdy914JRKQ', duration: '1:45:00', views: '780K' },
    ],
    'Probability and Statistics': [
      { id: 17, title: 'Statistics for Data Science', youtubeId: 'xxpc-HPKN28', duration: '8:15:00', views: '2.5M' },
      { id: 18, title: 'Probability Theory', youtubeId: 'uzkc-qNVoOk', duration: '1:30:00', views: '1.1M' },
      { id: 19, title: 'Hypothesis Testing', youtubeId: 'rZv6eXpY2iU', duration: '45:00', views: '650K' },
      { id: 20, title: 'Regression Analysis', youtubeId: 'zM4VZR0px8E', duration: '1:15:00', views: '890K' },
    ],
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: GraduationCap, visible: true },
    { id: 'assignments', label: 'Assignments', icon: FileText, visible: studentVisibility.assignments },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck, visible: studentVisibility.attendance },
    { id: 'notes', label: 'Notes', icon: BookOpen, visible: studentVisibility.notes },
    { id: 'timetable', label: 'Timetable', icon: Calendar, visible: studentVisibility.timetable },
    { id: 'results', label: 'Results', icon: Award, visible: studentVisibility.results },
    { id: 'announcements', label: 'Announcements', icon: Bell, visible: studentVisibility.announcements },
    { id: 'videos', label: 'Videos', icon: Play, visible: true },
  ].filter(item => item.visible);

  const handleSectionClick = (section: Section) => {
    setActiveSection(section);
    setSidebarOpen(false);
    // Reset selections when switching sections
    if (section !== 'notes') {
      setSelectedCourse(null);
      setSelectedSubject(null);
    }
    if (section !== 'videos') {
      setSelectedVideo(null);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'assignments':
        return (
          <div className="space-y-4">
            <h2 className="text-3xl font-bold gradient-text mb-6">Assignments</h2>
            <div className="grid gap-4">
              {assignments.map((assignment, idx) => (
                <AnimatedCard key={assignment.id} delay={idx * 0.1}>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold">{assignment.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          assignment.status === 'Submitted' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {assignment.status}
                        </span>
                      </div>
                      <p className="text-gray-400 mb-2">{assignment.subject}</p>
                      <p className="text-sm text-gray-500 mb-3">{assignment.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-400">Due Date:</span>
                        <span className="text-white">{new Date(assignment.dueDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="ml-4 px-4 py-2 rounded-lg bg-gradient-to-r from-electric-blue to-electric-purple text-white"
                    >
                      {assignment.status === 'Pending' ? 'Submit' : 'View'}
                    </motion.button>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        );

      case 'attendance':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold gradient-text mb-6">Attendance</h2>
            <AnimatedCard delay={0.1}>
              <div className="text-center mb-6">
                <div className="text-6xl font-bold gradient-text mb-2">{attendance.overall}%</div>
                <p className="text-gray-400">Overall Attendance</p>
                <div className="mt-4 flex justify-center gap-4 text-sm">
                  <span className="text-gray-400">Present: <span className="text-green-400 font-semibold">{attendance.present}</span></span>
                  <span className="text-gray-400">Absent: <span className="text-red-400 font-semibold">{attendance.absent}</span></span>
                  <span className="text-gray-400">Total: <span className="text-white font-semibold">{attendance.totalClasses}</span></span>
                </div>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-4 mb-6">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${attendance.overall}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="bg-gradient-to-r from-electric-blue to-electric-teal h-4 rounded-full"
                />
              </div>
            </AnimatedCard>
            <div className="grid gap-4">
              {attendance.subjects.map((subj, idx) => (
                <AnimatedCard key={idx} delay={0.2 + idx * 0.1}>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{subj.subject}</h3>
                      <p className="text-sm text-gray-400">{subj.present}/{subj.total} classes</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold gradient-text">{subj.percentage}%</div>
                      <div className="w-32 bg-gray-700 rounded-full h-2 mt-2">
                        <div className="bg-gradient-to-r from-electric-blue to-electric-teal h-2 rounded-full" style={{ width: `${subj.percentage}%` }} />
                      </div>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        );

      case 'notes':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold gradient-text mb-6">Notes</h2>
            {!selectedCourse ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Object.keys(courses).map((course, idx) => (
                  <AnimatedCard key={course} delay={idx * 0.1}>
                    <motion.button
                      onClick={() => setSelectedCourse(course)}
                      whileHover={{ scale: 1.05 }}
                      className="w-full text-left"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold">{course}</h3>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-400 mt-2">{Object.keys(courses[course as keyof typeof courses]).length} subjects</p>
                    </motion.button>
                  </AnimatedCard>
                ))}
              </div>
            ) : !selectedSubject ? (
              <div>
                <motion.button
                  onClick={() => setSelectedCourse(null)}
                  className="mb-4 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Back to Courses
                </motion.button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.keys(courses[selectedCourse as keyof typeof courses]).map((subject, idx) => (
                    <AnimatedCard key={subject} delay={idx * 0.1}>
                      <motion.button
                        onClick={() => setSelectedSubject(subject)}
                        whileHover={{ scale: 1.05 }}
                        className="w-full text-left"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-semibold">{subject}</h3>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-400 mt-2">
                          {courses[selectedCourse]?.[subject]?.length || 0} notes
                        </p>
                      </motion.button>
                    </AnimatedCard>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <motion.button
                    onClick={() => setSelectedSubject(null)}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                    Back
                  </motion.button>
                  <span className="text-gray-400">/</span>
                  <span className="text-white">{selectedCourse}</span>
                  <span className="text-gray-400">/</span>
                  <span className="text-white">{selectedSubject}</span>
                </div>
                <div className="grid gap-4">
                  {(courses[selectedCourse]?.[selectedSubject] || []).map((note, idx) => (
                    <AnimatedCard key={note.id} delay={idx * 0.1}>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-electric-blue to-electric-purple flex items-center justify-center">
                            <FileText className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold">{note.title}</h3>
                            <p className="text-sm text-gray-400">{note.type} • {note.size}</p>
                          </div>
                        </div>
                        <motion.button
                          onClick={() => {
                            // Create a download link
                            const link = document.createElement('a');
                            link.href = note.url;
                            link.download = `${note.title}.pdf`;
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                            // Show toast notification
                            toast.success(`Downloading ${note.title}...`);
                          }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 rounded-lg bg-gradient-to-r from-electric-blue to-electric-purple text-white flex items-center gap-2"
                        >
                          <Download className="w-4 h-4" />
                          Download
                        </motion.button>
                      </div>
                    </AnimatedCard>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'timetable':
        return (
          <div className="space-y-4">
            <h2 className="text-3xl font-bold gradient-text mb-6">Timetable</h2>
            <div className="grid gap-4">
              {timetable.map((classItem, idx) => {
                const date = new Date(classItem.date);
                return (
                  <AnimatedCard key={idx} delay={idx * 0.1}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold">{classItem.subject}</h3>
                          <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-medium">
                            {classItem.day}
                          </span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-400">
                          <p className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {classItem.time}
                          </p>
                          <p>Room: {classItem.room}</p>
                          <p>Instructor: {classItem.instructor}</p>
                          <p className="text-white font-medium">
                            {date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </AnimatedCard>
                );
              })}
            </div>
          </div>
        );

      case 'results':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold gradient-text mb-6">Results</h2>
            <AnimatedCard delay={0.1}>
              <div className="text-center mb-6">
                <div className="text-6xl font-bold gradient-text mb-2">{results.cgpa}</div>
                <p className="text-gray-400 mb-1">CGPA</p>
                <div className="text-3xl font-bold text-electric-teal">{results.grade}</div>
                <p className="text-sm text-gray-500 mt-2">{results.semester}</p>
              </div>
            </AnimatedCard>
            <div className="grid gap-4">
              {results.subjects.map((subj, idx) => (
                <AnimatedCard key={idx} delay={0.2 + idx * 0.1}>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{subj.subject}</h3>
                      <p className="text-sm text-gray-400">{subj.credits} credits</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold gradient-text">{subj.marks}%</div>
                      <div className="text-lg font-semibold text-electric-teal">{subj.grade}</div>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        );

      case 'announcements':
        return (
          <div className="space-y-4">
            <h2 className="text-3xl font-bold gradient-text mb-6">Announcements</h2>
            <div className="grid gap-4">
              {announcements.map((announcement, idx) => (
                <AnimatedCard key={announcement.id} delay={idx * 0.1}>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      announcement.type === 'Hackathon' ? 'bg-purple-500/20' :
                      announcement.type === 'Fest' ? 'bg-orange-500/20' :
                      'bg-blue-500/20'
                    }`}>
                      <Bell className={`w-6 h-6 ${
                        announcement.type === 'Hackathon' ? 'text-purple-400' :
                        announcement.type === 'Fest' ? 'text-orange-400' :
                        'text-blue-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold">{announcement.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          announcement.type === 'Hackathon' ? 'bg-purple-500/20 text-purple-400' :
                          announcement.type === 'Fest' ? 'bg-orange-500/20 text-orange-400' :
                          'bg-blue-500/20 text-blue-400'
                        }`}>
                          {announcement.type}
                        </span>
                      </div>
                      <p className="text-gray-400 mb-3">{announcement.description}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(announcement.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        );

      case 'videos':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold gradient-text mb-6">Video Courses</h2>
            {!selectedVideo ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(videos).map(([course, videoList], courseIdx) => (
                  <AnimatedCard key={course} delay={courseIdx * 0.1}>
                    <h3 className="text-xl font-semibold mb-4">{course}</h3>
                    <div className="space-y-3">
                      {videoList.map((video, idx) => (
                        <motion.button
                          key={video.id}
                          onClick={() => setSelectedVideo({ course, video })}
                          whileHover={{ scale: 1.02 }}
                          className="w-full flex items-center gap-3 p-3 glass rounded-lg hover:bg-white/5 transition-colors text-left"
                        >
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-electric-blue to-electric-purple flex items-center justify-center flex-shrink-0">
                            <Play className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{video.title}</p>
                            <p className="text-xs text-gray-400">{video.duration} • {video.views} views</p>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            ) : (
              <div>
                <motion.button
                  onClick={() => setSelectedVideo(null)}
                  className="mb-4 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Back to Videos
                </motion.button>
                <AnimatedCard delay={0.1}>
                  <h3 className="text-2xl font-semibold mb-4">{selectedVideo.video.title}</h3>
                  <div className="aspect-video w-full rounded-lg overflow-hidden mb-4">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${selectedVideo.video.youtubeId}`}
                      title={selectedVideo.video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span>{selectedVideo.video.duration}</span>
                    <span>•</span>
                    <span>{selectedVideo.video.views} views</span>
                    <span>•</span>
                    <span>{selectedVideo.course}</span>
                  </div>
                </AnimatedCard>
              </div>
            )}
          </div>
        );

      default: // dashboard
        return (
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-8 bg-gradient-to-r from-electric-blue/20 to-electric-purple/20 border border-electric-blue/30"
            >
              <h1 className="text-4xl font-bold mb-2 gradient-text">Welcome Back, {user?.name}! 🎓</h1>
              <p className="text-gray-400">Here's what's happening with your studies today.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <AnimatedCard delay={0.1}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Pending Assignments</p>
                    <p className="text-3xl font-bold gradient-text mt-2">{assignments.filter(a => a.status === 'Pending').length}</p>
                  </div>
                  <FileText className="w-12 h-12 text-electric-blue opacity-50" />
                </div>
              </AnimatedCard>

              <AnimatedCard delay={0.2}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Attendance</p>
                    <p className="text-3xl font-bold gradient-text mt-2">{attendance.overall}%</p>
                  </div>
                  <ClipboardCheck className="w-12 h-12 text-electric-teal opacity-50" />
                </div>
              </AnimatedCard>

              <AnimatedCard delay={0.3}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">CGPA</p>
                    <p className="text-3xl font-bold gradient-text mt-2">{results.cgpa}</p>
                  </div>
                  <Award className="w-12 h-12 text-electric-purple opacity-50" />
                </div>
              </AnimatedCard>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sidebarItems.filter(item => item.id !== 'dashboard' && item.id !== 'videos').map((item, idx) => {
                const Icon = item.icon;
                return (
                  <AnimatedCard key={item.id} delay={0.4 + idx * 0.1}>
                    <motion.button
                      onClick={() => handleSectionClick(item.id as Section)}
                      whileHover={{ scale: 1.05 }}
                      className="w-full text-left"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-electric-blue to-electric-purple flex items-center justify-center mb-3`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold mb-1">{item.label}</h3>
                      <p className="text-sm text-gray-400">Click to view details</p>
                    </motion.button>
                  </AnimatedCard>
                );
              })}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-64 glass border-r border-white/10 z-50 overflow-y-auto"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold gradient-text">Tech Bytes</h2>
                  <motion.button
                    onClick={() => setSidebarOpen(false)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="lg:hidden"
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>
                <nav className="space-y-2">
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => handleSectionClick(item.id as Section)}
                        whileHover={{ x: 5 }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                          activeSection === item.id
                            ? 'bg-gradient-to-r from-electric-blue to-electric-purple text-white'
                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                      </motion.button>
                    );
                  })}
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="glass border-b border-white/10 sticky top-0 z-30">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="lg:hidden"
                >
                  <Menu className="w-6 h-6" />
                </motion.button>
                <div className="hidden lg:flex items-center gap-4">
                  <h1 className="text-2xl font-bold gradient-text">Tech Bytes</h1>
                  <span className="text-gray-400">|</span>
                  <span className="text-gray-400">{user?.name}</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-400">Students: <span className="text-white">250</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-400">Faculty: <span className="text-white">25</span></span>
                  </div>
                </div>
                <motion.button
                  onClick={handleLogout}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg glass hover:bg-red-500/20 text-red-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm hidden sm:inline">Logout</span>
                </motion.button>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 glass border-l border-white/10">
        <div className="p-4 sticky top-0">
          <h2 className="text-2xl font-bold gradient-text mb-6">Tech Bytes</h2>
          <nav className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handleSectionClick(item.id as Section)}
                  whileHover={{ x: 5 }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-electric-blue to-electric-purple text-white'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              );
            })}
          </nav>
        </div>
      </aside>
    </div>
  );
}
