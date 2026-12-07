import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Padmapur Kumbha Jal — A Sacred Moment of Godavari',
  description: 'Padmapur Kumbha Jal — 250 ml and 500 ml of Godavari, presented to municipal corporations, five-star hotels, and government delegates for Nashik Simhastha 2027.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
