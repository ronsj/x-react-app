import { ExploreScreen } from '@x-react-app/ui';
import { version } from 'expo/package.json';
import { ScrollView, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, YStack } from 'tamagui';

export default function Explore() {
  const safeAreaInsets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const theme = useTheme();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background.val }}
      contentContainerStyle={{ flexGrow: 1 }}
      contentInset={{
        ...safeAreaInsets,
        bottom: safeAreaInsets.bottom + 80,
      }}
    >
      <YStack flex={1} style={{ alignItems: 'center' }}>
        <ExploreScreen
          colorScheme={colorScheme === 'unspecified' ? null : colorScheme}
          expoVersion={version}
          expoBadgeLight={require('@/assets/images/expo-badge.png')}
          expoBadgeDark={require('@/assets/images/expo-badge-white.png')}
          tutorialImage={require('@/assets/images/tutorial-web.png')}
          reactLogo={require('@/assets/images/react-logo.png')}
        />
      </YStack>
    </ScrollView>
  );
}
