'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import LoginPage from '@/components/LoginPage';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && isAuthenticated && user) {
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
    }
  }, [mounted, isAuthenticated, user, router]);

  // Prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  // Always show login page if not authenticated
  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return null;
}
