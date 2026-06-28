import type { Metadata } from 'next';
import '../public/tamagui.generated.css';
import { NextTamaguiProvider } from './NextTamaguiProvider';

export const metadata: Metadata = {
  title: 'Pickle Q',
  description: 'Pickle Q web interface',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <NextTamaguiProvider>{children}</NextTamaguiProvider>
      </body>
    </html>
  );
}
