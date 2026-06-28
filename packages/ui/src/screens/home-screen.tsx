import { H1, Paragraph, YStack } from 'tamagui';

export function HomeScreen() {
  return (
    <YStack
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100%',
        padding: 16,
        gap: 8,
      }}
    >
      <H1 color="$color">x-react-app</H1>
      <Paragraph color="$color">
        Web interface powered by Next.js and Tamagui!
      </Paragraph>
    </YStack>
  );
}
