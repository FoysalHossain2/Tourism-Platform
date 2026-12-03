'use client';
import { useRouter } from 'next/navigation';
import { PlaceWizard } from '@/components/place-wizard';
import { submitPlace } from '@/lib/place-api';

export default function AddPlacePage() {
  const router = useRouter();
  return (
    <PlaceWizard
      onSubmit={submitPlace}
      onExit={() => router.push('/')}
    />
  );
}
