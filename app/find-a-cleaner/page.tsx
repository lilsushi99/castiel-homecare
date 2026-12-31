import type { Metadata } from 'next';
import FindCleanerPage from '@/src/FindCleanerPage';
import { PixelBand } from '@/src/components/booking/PixelBand';
import '@/src/booking.css';

const description = 'Answer a few quick questions about your home and cleaning needs. Review your request and find a cleaner near you with Castiel.';
export const metadata: Metadata = {
  title: 'Find a cleaner — Castiel',
  description,
  alternates: { canonical: '/find-a-cleaner' },
  openGraph: { title: 'Find a cleaner — Castiel', description, url: '/find-a-cleaner' },
};

export default function Page() {
  return <FindCleanerPage pixels={<PixelBand />} />;
}
