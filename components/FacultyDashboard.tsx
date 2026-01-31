'use client';

import { useAdminStore } from '@/store/adminStore';
import AnimatedCard from './AnimatedCard';
import { 
  FileText, Calendar, Bell, ClipboardCheck, Award, Users,
  Plus, Upload, Edit, BarChart3
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function FacultyDashboard() {
  const { facultyVisibility, students } = useAdminStore();

  const features = [
    {
      id: 'assignments',
      title: 'Create Assignments',
      icon: FileText,
      visible: facultyVisibility.assignments,
      color: 'from-blue-500 to-cyan-500',
      action: 'Create New',
      description: 'Create and manage assignments',
    },
    {
      id: 'students',
      title: 'Student List',
      icon: Users,
      visible: true,
      color: 'from-purple-500 to-pink-500',
      action: 'View All',
      description: `Manage ${students.length} students`,
    },
    {
      id: 'attendance',
      title: 'Mark Attendance',
      icon: ClipboardCheck,
      visible: facultyVisibility.attendance,
      color: 'from-teal-500 to-green-500',
      action: 'Mark Now',
      description: 'Record student attendance',
    },
    {
      id: 'results',
      title: 'Upload Marks',
      icon: Upload,
      visible: facultyVisibility.results,
      color: 'from-orange-500 to-red-500',
      action: 'Upload',
      description: 'Upload and manage student marks',
    },
    {
      id: 'announcements',
      title: 'Announcements',
      icon: Bell,
      visible: facultyVisibility.announcements,
      color: 'from-indigo-500 to-purple-500',
      action: 'Post',
      description: 'Post important announcements',
    },
    {
      id: 'timetable',
      title: 'Timetable',
      icon: Calendar,
      visible: facultyVisibility.timetable,
      color: 'from-yellow-500 to-orange-500',
      action: 'View',
      description: 'View your teaching schedule',
    },
  ];

  const visibleFeatures = features.filter((f) => f.visible);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-8 bg-gradient-to-r from-electric-purple/20 to-electric-teal/20 border border-electric-purple/30"
      >
        <h1 className="text-3xl font-bold mb-2 gradient-text">Welcome, Professor! 🧑‍🏫</h1>
        <p className="text-gray-400">Manage your classes and students efficiently.</p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <AnimatedCard delay={0.1}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Students</p>
              <p className="text-3xl font-bold gradient-text mt-2">{students.length}</p>
            </div>
            <Users className="w-12 h-12 text-electric-blue opacity-50" />
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.2}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Assignments</p>
              <p className="text-3xl font-bold gradient-text mt-2">12</p>
            </div>
            <FileText className="w-12 h-12 text-electric-purple opacity-50" />
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.3}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Pending Reviews</p>
              <p className="text-3xl font-bold gradient-text mt-2">8</p>
            </div>
            <Edit className="w-12 h-12 text-electric-teal opacity-50" />
          </div>
        </AnimatedCard>

        <AnimatedCard delay={0.4}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Avg. Performance</p>
              <p className="text-3xl font-bold gradient-text mt-2">87%</p>
            </div>
            <BarChart3 className="w-12 h-12 text-electric-teal opacity-50" />
          </div>
        </AnimatedCard>
      </div>

      {/* Features Grid */}
      {visibleFeatures.length > 0 ? (
        <div>
          <h2 className="text-2xl font-bold mb-4">Your Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <AnimatedCard key={feature.id} delay={idx * 0.1}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="space-y-4"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-2`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-400 mb-3">{feature.description}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-2 rounded-lg bg-gradient-to-r ${feature.color} text-white font-medium flex items-center justify-center gap-2`}
                    >
                      {feature.id === 'assignments' && <Plus className="w-4 h-4" />}
                      {feature.action}
                    </motion.button>
                  </motion.div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      ) : (
        <AnimatedCard>
          <div className="text-center py-12">
            <Users className="w-16 h-16 mx-auto mb-4 text-gray-500 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No Features Available</h3>
            <p className="text-gray-400">
              Your admin hasn't enabled any features yet. Please contact your administrator.
            </p>
          </div>
        </AnimatedCard>
      )}

      {/* Student List Preview */}
      {visibleFeatures.length > 0 && (
        <AnimatedCard delay={0.5}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Recent Students</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-lg glass hover:bg-white/10 transition-colors text-sm"
            >
              View All
            </motion.button>
          </div>
          <div className="space-y-3">
            {students.slice(0, 5).map((student, idx) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                className="flex items-center justify-between p-4 glass rounded-xl hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-electric-blue to-electric-purple flex items-center justify-center text-white font-semibold">
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-gray-400">{student.email}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{student.enrollment}</span>
              </motion.div>
            ))}
          </div>
        </AnimatedCard>
      )}
    </div>
  );
}
