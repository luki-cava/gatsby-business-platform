import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gatsby | Parametric Insurance Platform',
  description: 'Transparent, market-priced business insurance through prediction markets',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
