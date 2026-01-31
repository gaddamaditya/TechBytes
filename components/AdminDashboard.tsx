'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, GraduationCap, Settings, Eye, EyeOff, Plus, Edit, Trash2,
  FileText, Calendar, Bell, ClipboardCheck, Award
} from 'lucide-react';
import { useAdminStore, Student, Faculty } from '@/store/adminStore';
import AnimatedCard from './AnimatedCard';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const {
    students,
    faculty,
    studentVisibility,
    facultyVisibility,
    addStudent,
    updateStudent,
    deleteStudent,
    addFaculty,
    updateFaculty,
    deleteFaculty,
    updateStudentVisibility,
    updateFacultyVisibility,
  } = useAdminStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'faculty' | 'settings'>('overview');
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [showFacultyForm, setShowFacultyForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);

  const handleAddStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addStudent({
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      enrollment: formData.get('enrollment') as string,
    });
    toast.success('Student added successfully!');
    setShowStudentForm(false);
    e.currentTarget.reset();
  };

  const handleUpdateStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingStudent) return;
    const formData = new FormData(e.currentTarget);
    updateStudent(editingStudent.id, {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      enrollment: formData.get('enrollment') as string,
    });
    toast.success('Student updated successfully!');
    setEditingStudent(null);
    e.currentTarget.reset();
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      deleteStudent(id);
      toast.success('Student deleted successfully!');
    }
  };

  const handleAddFaculty = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addFaculty({
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      department: formData.get('department') as string,
    });
    toast.success('Faculty added successfully!');
    setShowFacultyForm(false);
    e.currentTarget.reset();
  };

  const handleUpdateFaculty = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingFaculty) return;
    const formData = new FormData(e.currentTarget);
    updateFaculty(editingFaculty.id, {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      department: formData.get('department') as string,
    });
    toast.success('Faculty updated successfully!');
    setEditingFaculty(null);
    e.currentTarget.reset();
  };

  const handleDeleteFaculty = (id: string) => {
    if (confirm('Are you sure you want to delete this faculty member?')) {
      deleteFaculty(id);
      toast.success('Faculty deleted successfully!');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Settings },
    { id: 'students', label: 'Students', icon: GraduationCap },
    { id: 'faculty', label: 'Faculty', icon: Users },
    { id: 'settings', label: 'Visibility', icon: Eye },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <AnimatedCard delay={0.1}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Students</p>
              <p className="text-3xl font-bold gradient-text mt-2">{students.length}</p>
            </div>
            <GraduationCap className="w-12 h-12 text-electric-blue opacity-50" />
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.2}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Faculty</p>
              <p className="text-3xl font-bold gradient-text mt-2">{faculty.length}</p>
            </div>
            <Users className="w-12 h-12 text-electric-purple opacity-50" />
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.3}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Features</p>
              <p className="text-3xl font-bold gradient-text mt-2">
                {Object.values(studentVisibility).filter(Boolean).length}
              </p>
            </div>
            <Settings className="w-12 h-12 text-electric-teal opacity-50" />
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.4}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">System Status</p>
              <p className="text-3xl font-bold text-electric-teal mt-2">✓</p>
            </div>
            <Award className="w-12 h-12 text-electric-teal opacity-50" />
          </div>
        </AnimatedCard>
      </div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-2 flex gap-2"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-electric-blue to-electric-purple text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{tab.label}</span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <AnimatedCard>
              <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Plus, label: 'Add Student', action: () => setShowStudentForm(true) },
                  { icon: Plus, label: 'Add Faculty', action: () => setShowFacultyForm(true) },
                  { icon: Settings, label: 'Settings', action: () => setActiveTab('settings') },
                  { icon: Eye, label: 'Visibility', action: () => setActiveTab('settings') },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={idx}
                      onClick={item.action}
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="glass p-4 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2 text-electric-blue" />
                      <p className="text-sm">{item.label}</p>
                    </motion.button>
                  );
                })}
              </div>
            </AnimatedCard>
          </motion.div>
        )}

        {activeTab === 'students' && (
          <motion.div
            key="students"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Students</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowStudentForm(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-electric-blue to-electric-purple text-white"
              >
                <Plus className="w-4 h-4" />
                Add Student
              </motion.button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {students.map((student, idx) => (
                <AnimatedCard key={student.id} delay={idx * 0.1}>
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{student.name}</h3>
                        <p className="text-sm text-gray-400">{student.email}</p>
                        <p className="text-xs text-gray-500 mt-1">ID: {student.enrollment}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setEditingStudent(student)}
                        className="flex-1 px-3 py-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors text-sm"
                      >
                        <Edit className="w-4 h-4 inline mr-1" />
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDeleteStudent(student.id)}
                        className="flex-1 px-3 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors text-sm"
                      >
                        <Trash2 className="w-4 h-4 inline mr-1" />
                        Delete
                      </motion.button>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'faculty' && (
          <motion.div
            key="faculty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Faculty</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowFacultyForm(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-electric-blue to-electric-purple text-white"
              >
                <Plus className="w-4 h-4" />
                Add Faculty
              </motion.button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {faculty.map((fac, idx) => (
                <AnimatedCard key={fac.id} delay={idx * 0.1}>
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{fac.name}</h3>
                        <p className="text-sm text-gray-400">{fac.email}</p>
                        <p className="text-xs text-gray-500 mt-1">{fac.department}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setEditingFaculty(fac)}
                        className="flex-1 px-3 py-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors text-sm"
                      >
                        <Edit className="w-4 h-4 inline mr-1" />
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDeleteFaculty(fac.id)}
                        className="flex-1 px-3 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors text-sm"
                      >
                        <Trash2 className="w-4 h-4 inline mr-1" />
                        Delete
                      </motion.button>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            key="settings"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Student Visibility */}
            <AnimatedCard>
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-6 h-6 text-electric-blue" />
                <h2 className="text-2xl font-bold">Student Dashboard Visibility</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(studentVisibility).map(([key, value]) => {
                  const icons: Record<string, any> = {
                    assignments: FileText,
                    notes: ClipboardCheck,
                    timetable: Calendar,
                    announcements: Bell,
                    attendance: ClipboardCheck,
                    results: Award,
                  };
                  const Icon = icons[key] || Eye;
                  const label = key.charAt(0).toUpperCase() + key.slice(1);
                  
                  return (
                    <motion.div
                      key={key}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center justify-between p-4 glass rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-gray-400" />
                        <span className="text-sm">{label}</span>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateStudentVisibility({ [key]: !value })}
                        className={`w-12 h-6 rounded-full relative transition-colors ${
                          value ? 'bg-electric-blue' : 'bg-gray-600'
                        }`}
                      >
                        <motion.div
                          className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                          animate={{ x: value ? 24 : 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      </motion.button>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatedCard>

            {/* Faculty Visibility */}
            <AnimatedCard>
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-electric-purple" />
                <h2 className="text-2xl font-bold">Faculty Dashboard Visibility</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(facultyVisibility).map(([key, value]) => {
                  const icons: Record<string, any> = {
                    assignments: FileText,
                    notes: ClipboardCheck,
                    timetable: Calendar,
                    announcements: Bell,
                    attendance: ClipboardCheck,
                    results: Award,
                  };
                  const Icon = icons[key] || Eye;
                  const label = key.charAt(0).toUpperCase() + key.slice(1);
                  
                  return (
                    <motion.div
                      key={key}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center justify-between p-4 glass rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-gray-400" />
                        <span className="text-sm">{label}</span>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => updateFacultyVisibility({ [key]: !value })}
                        className={`w-12 h-6 rounded-full relative transition-colors ${
                          value ? 'bg-electric-purple' : 'bg-gray-600'
                        }`}
                      >
                        <motion.div
                          className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                          animate={{ x: value ? 24 : 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      </motion.button>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatedCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Student Form Modal */}
      <AnimatePresence>
        {(showStudentForm || editingStudent) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => {
              setShowStudentForm(false);
              setEditingStudent(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-6 w-full max-w-md"
            >
              <h3 className="text-2xl font-bold mb-4">
                {editingStudent ? 'Edit Student' : 'Add Student'}
              </h3>
              <form onSubmit={editingStudent ? handleUpdateStudent : handleAddStudent}>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    defaultValue={editingStudent?.name}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-electric-blue focus:bg-white/10 transition-all text-white placeholder-gray-400"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    defaultValue={editingStudent?.email}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-electric-blue focus:bg-white/10 transition-all text-white placeholder-gray-400"
                  />
                  <input
                    type="text"
                    name="enrollment"
                    placeholder="Enrollment ID"
                    defaultValue={editingStudent?.enrollment}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-electric-blue focus:bg-white/10 transition-all text-white placeholder-gray-400"
                  />
                  <div className="flex gap-3">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-electric-blue to-electric-purple text-white font-semibold"
                    >
                      {editingStudent ? 'Update' : 'Add'}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setShowStudentForm(false);
                        setEditingStudent(null);
                      }}
                      className="flex-1 px-4 py-3 rounded-xl glass text-white font-semibold"
                    >
                      Cancel
                    </motion.button>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Faculty Form Modal */}
      <AnimatePresence>
        {(showFacultyForm || editingFaculty) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => {
              setShowFacultyForm(false);
              setEditingFaculty(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-6 w-full max-w-md"
            >
              <h3 className="text-2xl font-bold mb-4">
                {editingFaculty ? 'Edit Faculty' : 'Add Faculty'}
              </h3>
              <form onSubmit={editingFaculty ? handleUpdateFaculty : handleAddFaculty}>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    defaultValue={editingFaculty?.name}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-electric-blue focus:bg-white/10 transition-all text-white placeholder-gray-400"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    defaultValue={editingFaculty?.email}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-electric-blue focus:bg-white/10 transition-all text-white placeholder-gray-400"
                  />
                  <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    defaultValue={editingFaculty?.department}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-electric-blue focus:bg-white/10 transition-all text-white placeholder-gray-400"
                  />
                  <div className="flex gap-3">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-electric-blue to-electric-purple text-white font-semibold"
                    >
                      {editingFaculty ? 'Update' : 'Add'}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setShowFacultyForm(false);
                        setEditingFaculty(null);
                      }}
                      className="flex-1 px-4 py-3 rounded-xl glass text-white font-semibold"
                    >
                      Cancel
                    </motion.button>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
