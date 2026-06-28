import type { Metadata } from 'next';
import '../public/tamagui.generated.css';
import { NextTamaguiProvider } from './NextTamaguiProvider';

export const metadata: Metadata = {
  title: 'x-react-app',
  description: 'x-react-app web interface',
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
