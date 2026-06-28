import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useColorScheme } from 'react-native';
import { useTheme } from 'tamagui';

export default function AppTabs() {
  const scheme = useColorScheme();
  const theme = useTheme();
  const isDark = scheme === 'dark';

  return (
    <NativeTabs
      backgroundColor={theme.background.val}
      indicatorColor={theme.backgroundHover.val}
      labelStyle={{ selected: { color: theme.color.val } }}
      tintColor={isDark ? theme.color.val : undefined}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
