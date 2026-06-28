'use client';

import { H1, Paragraph, YStack } from 'tamagui';

export default function Home() {
  return (
    <YStack
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: 16,
        gap: 8,
      }}
    >
      <H1 color="$color">Pickle Q</H1>
      <Paragraph color="$color">
        Web interface powered by Next.js and Tamagui.
      </Paragraph>
    </YStack>
  );
}
