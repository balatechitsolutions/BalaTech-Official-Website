import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://balatech.tech'),
  title: { default: 'BalaTech IT Solutions | Digital products that move business forward', template: '%s | BalaTech IT Solutions' },
  description: 'BalaTech IT Solutions builds modern websites, e-commerce experiences, business software, and practical digital solutions for growing businesses.',
  openGraph: { title: 'BalaTech IT Solutions', description: 'Digital products that move business forward.', url: 'https://balatech.tech', siteName: 'BalaTech IT Solutions', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
