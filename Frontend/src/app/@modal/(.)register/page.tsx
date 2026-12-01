'use client';

import { useRouter } from 'next/navigation';
import AuthModal from '@/components/auth/AuthModal';
import RegisterCard from '@/components/auth/RegisterCard';
import { getRoleDashboardPath } from '@/context/AuthContext';
import type { User } from '@/types/auth';

export default function InterceptedRegisterPage() {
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
      <RegisterCard onSuccess={handleSuccess} replaceLinks />
    </AuthModal>
  );
}
