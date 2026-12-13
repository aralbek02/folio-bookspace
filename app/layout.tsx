import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FOLIO — A quieter way to find your next read',
  description: 'FOLIO is an editorial, responsive book discovery library with genre filters, saved reading lists and thoughtful recommendations.',
  applicationName: 'FOLIO BookSpace',
  authors: [{ name: 'Қуанышев Аралбек' }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
