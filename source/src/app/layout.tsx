import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { assetPath } from '@/data/portfolio';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://federiconahuelbaiocco.github.io'),
  title: 'Federico Baiocco | Full Stack Developer Jr. | Product Builder',
  description:
    'Portafolio de Federico Nahuel Baiocco, Full Stack Developer Jr. y Product Builder. Especialista en soluciones SaaS, UX de campo, prevención estricta de errores y lógica de negocio.',
  authors: [{ name: 'Federico Nahuel Baiocco' }],
  keywords: [
    'Federico Baiocco',
    'Full Stack Developer Jr',
    'Product Builder',
    'Next.js',
    'TypeScript',
    'React',
    'PostgreSQL',
    '.NET',
    'C#',
    'SQL Server',
    'SaaS',
    'UX de Campo',
  ],
  openGraph: {
    type: 'website',
    url: 'https://federiconahuelbaiocco.github.io/Portafolio/',
    title: 'Federico Baiocco | Full Stack Developer Jr. & Product Builder',
    description:
      'Especialista en Soluciones SaaS, UX de Campo y Lógica de Negocio.',
    images: ['https://federiconahuelbaiocco.github.io/Portafolio/img/foto-perfil1.jpeg'],
  },
  icons: {
    icon: assetPath('/img/favicon.svg'),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-slate-50 text-slate-900 dark:bg-[#090b10] dark:text-slate-100 selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
