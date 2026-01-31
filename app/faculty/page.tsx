'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import DashboardLayout from '@/components/DashboardLayout';
import FacultyDashboard from '@/components/FacultyDashboard';

export default function FacultyPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'faculty') {
      router.push('/');
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || user?.role !== 'faculty') {
    return null;
  }

  return (
    <DashboardLayout title="Faculty Dashboard" role="faculty">
      <FacultyDashboard />
    </DashboardLayout>
  );
}
