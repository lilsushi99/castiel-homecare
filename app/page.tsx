import type { Metadata } from 'next';
import App from '@/src/App';
import { AboutSection } from '@/src/components/AboutSection';

export const metadata: Metadata = {
  title: 'Castiel — Let us handle the cleaning',
  description: 'Castiel connects busy people with cleaners they can count on. Request a cleaner, get matched, pay, and come home to a clean apartment.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Castiel — Let us handle the cleaning', description: 'Book a cleaner for your apartment in a few minutes. Request, get matched, and get on with your day.', url: '/' },
};

export default function HomePage() {
  return <App about={<AboutSection />} />;
}
