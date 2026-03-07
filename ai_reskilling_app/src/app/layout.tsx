import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { headers } from 'next/headers';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'AI Reskilling',
  description:
    'AIリスキリングのインタラクティブ学習プラットフォーム — Google・Anthropic・OpenAI・東京大学公式教材に基づく。',
  keywords: ['AI', 'machine learning', 'reskilling', 'education', 'Claude', 'AI学習'],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // next-intl middleware sets x-next-intl-locale header
  const headersList = await headers();
  const locale = headersList.get('x-next-intl-locale') ?? 'ja';

  return (
    <html lang={locale} className={inter.variable}>
      <body className="min-h-screen bg-slate-50 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
