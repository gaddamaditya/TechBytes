'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { User, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const router = useRouter();
  const { login } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Username field accepts email addresses (our system uses email)
      const user = await login(username, password);
      
      if (user) {
        toast.success(`Welcome, ${user.name}!`);
        
        // Wait for animation
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        // Redirect based on role
        switch (user.role) {
          case 'admin':
            router.push('/admin');
            break;
          case 'student':
            router.push('/student');
            break;
          case 'faculty':
            router.push('/faculty');
            break;
        }
      } else {
        toast.error('Invalid credentials. Please try again.');
        setIsLoading(false);
      }
    } catch (error) {
      toast.error('Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-hidden relative bg-[#0a0a0f] flex">
      {/* Left Section - Welcome & Illustration */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="hidden lg:flex lg:w-1/2 flex-col justify-center items-start pl-16 pr-8 relative"
      >
        {/* WELCOME Text */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-7xl font-bold text-white mb-12 tracking-tight"
        >
          WELCOME
        </motion.h1>

        {/* Isometric Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative w-full max-w-lg"
        >
          {/* Person at Computer Illustration */}
          <svg
            viewBox="0 0 400 300"
            className="w-full h-auto"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Desk */}
            <motion.rect
              x="50"
              y="200"
              width="300"
              height="20"
              fill="#4A90E2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            />
            
            {/* Chair */}
            <motion.rect
              x="80"
              y="180"
              width="40"
              height="40"
              fill="#4A90E2"
              rx="4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            />
            
            {/* Person (back view) */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {/* Head */}
              <circle cx="200" cy="120" r="25" fill="#E8E8E8" />
              {/* Body */}
              <rect x="180" y="145" width="40" height="50" fill="#4A90E2" rx="4" />
              {/* Glasses */}
              <circle cx="190" cy="120" r="8" fill="none" stroke="#4A90E2" strokeWidth="2" />
              <circle cx="210" cy="120" r="8" fill="none" stroke="#4A90E2" strokeWidth="2" />
              <line x1="198" y1="120" x2="202" y2="120" stroke="#4A90E2" strokeWidth="2" />
            </motion.g>
            
            {/* Monitor */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <rect x="150" y="100" width="100" height="80" fill="#E8E8E8" rx="4" />
              <rect x="155" y="105" width="90" height="70" fill="#4A90E2" rx="2" />
              {/* Screen content - profile circle */}
              <circle cx="200" cy="135" r="15" fill="#E8E8E8" />
              <circle cx="200" cy="135" r="12" fill="#4A90E2" />
              {/* Three dots */}
              <circle cx="185" cy="155" r="2" fill="#E8E8E8" />
              <circle cx="200" cy="155" r="2" fill="#E8E8E8" />
              <circle cx="215" cy="155" r="2" fill="#E8E8E8" />
            </motion.g>
            
            {/* Keyboard */}
            <motion.rect
              x="160"
              y="200"
              width="80"
              height="15"
              fill="#E8E8E8"
              rx="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            />
            
            {/* Headphones */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <ellipse cx="200" cy="100" rx="35" ry="20" fill="none" stroke="#4A90E2" strokeWidth="3" />
              <rect x="165" y="100" width="8" height="15" fill="#4A90E2" />
              <rect x="227" y="100" width="8" height="15" fill="#4A90E2" />
            </motion.g>
            
            {/* Light Bulb Icon */}
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, type: 'spring' }}
            >
              <circle cx="100" cy="80" r="20" fill="#4A90E2" opacity="0.3" />
              <circle cx="100" cy="80" r="15" fill="#4A90E2" />
              <rect x="95" y="95" width="10" height="5" fill="#4A90E2" rx="2" />
              {/* Glow effect */}
              <circle cx="100" cy="80" r="25" fill="#4A90E2" opacity="0.2" className="animate-pulse" />
            </motion.g>
            
            {/* Gear Icons */}
            <motion.g
              initial={{ opacity: 0, rotate: -180 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 1.2, type: 'spring' }}
            >
              <circle cx="320" cy="100" r="12" fill="#4A90E2" />
              <circle cx="320" cy="100" r="8" fill="#0a0a0f" />
              <rect x="315" y="95" width="10" height="10" fill="#4A90E2" rx="1" />
              <rect x="320" y="90" width="10" height="10" fill="#4A90E2" rx="1" />
            </motion.g>
            
            <motion.g
              initial={{ opacity: 0, rotate: 180 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 1.3, type: 'spring' }}
            >
              <circle cx="340" cy="130" r="10" fill="#4A90E2" />
              <circle cx="340" cy="130" r="6" fill="#0a0a0f" />
              <rect x="336" y="126" width="8" height="8" fill="#4A90E2" rx="1" />
            </motion.g>
          </svg>
        </motion.div>
      </motion.div>

      {/* Right Section - Login Form */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full lg:w-1/2 flex flex-col justify-center items-center px-8 py-12 bg-[#0a0a0f]"
      >
        <div className="w-full max-w-md">
          {/* Profile Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="flex justify-center mb-6"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#4A90E2] to-[#357ABD] flex items-center justify-center shadow-lg shadow-blue-500/50">
              <User className="w-12 h-12 text-white" />
            </div>
          </motion.div>

          {/* Sign In Text */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-semibold text-white text-center mb-8"
          >
            Sign In
          </motion.h2>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="relative"
            >
              <User className="absolute left-0 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 ml-1" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
                className="w-full pl-10 pr-4 py-4 bg-transparent border-0 border-b-2 border-gray-600 focus:border-[#4A90E2] transition-colors text-white placeholder-gray-500 focus:outline-none"
              />
            </motion.div>

            {/* Password Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="relative"
            >
              <Lock className="absolute left-0 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 ml-1" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full pl-10 pr-12 py-4 bg-transparent border-0 border-b-2 border-gray-600 focus:border-[#4A90E2] transition-colors text-white placeholder-gray-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-2"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </motion.div>

            {/* LOGIN Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="pt-4"
            >
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-lg font-semibold text-white relative overflow-hidden bg-gradient-to-r from-[#4A90E2] to-[#357ABD] shadow-lg shadow-blue-500/50"
              >
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center gap-2"
                    >
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Signing in...</span>
                    </motion.div>
                  ) : (
                    <motion.span
                      key="text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      LOGIN
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          </form>

          {/* Forgot Password */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-6"
          >
            <a
              href="#"
              className="text-white text-sm hover:text-[#4A90E2] transition-colors"
            >
              Forgot Password ?
            </a>
          </motion.div>

          {/* Sign Up */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex items-center justify-end gap-2 mt-8"
          >
            <span className="text-gray-400 text-sm">No account yet?</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-lg bg-[#4A90E2]/20 text-[#4A90E2] hover:bg-[#4A90E2]/30 transition-colors text-sm font-medium"
            >
              SIGN UP NOW
            </motion.button>
          </motion.div>

          {/* Demo Credentials - Hidden on mobile, shown on desktop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 p-4 bg-white/5 rounded-lg border border-white/10 hidden lg:block"
          >
            <p className="text-xs text-gray-400 mb-2">Demo Credentials:</p>
            <div className="space-y-1 text-xs text-gray-300">
              <p>👑 Admin: admin@techbytes.com / admin123</p>
              <p>🎓 Student: student@techbytes.com / student123</p>
              <p>🧑‍🏫 Faculty: faculty@techbytes.com / faculty123</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
