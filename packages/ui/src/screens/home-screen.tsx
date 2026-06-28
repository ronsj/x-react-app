import { Platform } from 'react-native';
import { H1, Paragraph, YStack, XStack, Input, Button } from 'tamagui';

export function HomeScreen() {
  return (
    <YStack
      p="$4"
      gap="$2"
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        ...(Platform.OS === 'web' ? { minHeight: '100vh' } : {}),
      }}
    >
      <H1 color="$color" style={{ textAlign: 'center' }}>
        x-react-app
      </H1>
      <Paragraph color="$color" style={{ textAlign: 'center' }}>
        Next.js + React Native
      </Paragraph>
    </YStack>
  );
}
