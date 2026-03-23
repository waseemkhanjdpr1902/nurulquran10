import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NurulQuran — Quran, Hadith, Duas & Azkar',
  description: 'Complete Islamic companion. 114 Surahs, 6 Hadith books, Daily Duas, Azkar, Lessons & AI Guide.',
  keywords: ['Quran','Hadith','Duas','Azkar','Islamic','Muslim','Surah'],
  openGraph: { title: 'NurulQuran', description: 'Complete Islamic companion', type: 'website' },
}

export const viewport: Viewport = {
  width: 'device-width', initialScale: 1, themeColor: '#0b0b0f',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
