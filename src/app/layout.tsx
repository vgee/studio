import type {Metadata} from 'next';
import './globals.css';
import {Toaster} from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'BizFlow',
  description: 'ERP for small businesses',
};

export default function RootLayout({
                             children,
                           }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
      <body className="antialiased">
      {children}
      <Toaster/>
      </body>
      </html>
  );
}
