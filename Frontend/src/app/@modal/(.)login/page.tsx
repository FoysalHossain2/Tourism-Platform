'use client';

import { useRouter } from 'next/navigation';
import AuthModal from '@/components/auth/AuthModal';
import LoginCard from '@/components/auth/LoginCard';
import { getRoleDashboardPath } from '@/context/AuthContext';
import type { User } from '@/types/auth';

export default function InterceptedLoginPage() {
  const router = useRouter();

  const handleSuccess = (user: User) => {
    if (user.role === 'tourist') {
      router.back();
    } else {
      router.replace(getRoleDashboardPath(user.role));
    }
  };

  return (
    <AuthModal>
      <LoginCard onSuccess={handleSuccess} replaceLinks />
    </AuthModal>
  );
}
