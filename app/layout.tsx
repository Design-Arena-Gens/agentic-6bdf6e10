import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Crude Oil News Agent',
  description: 'Fetches high-intensity crude oil news and posts to Telegram',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
