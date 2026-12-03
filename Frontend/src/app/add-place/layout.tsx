import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book a Tour – Torisom',
  description: 'Add a place and book a tour with Torisom.',
};

export default function AddPlaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
