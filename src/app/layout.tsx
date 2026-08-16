import type { Metadata } from 'next';
import { Syne, DM_Sans, Inter } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-dm-sans',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'LearnReady — AI UK Visa Document Checklist Generator',
  description: 'Generate a personalized UK visa document checklist in seconds. Tailored to your nationality, visa type, and personal situation.',
  keywords: 'UK visa, visa checklist, document generator, immigration UK, student visa, skilled worker visa, LearnReady',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
