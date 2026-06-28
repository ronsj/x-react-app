import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import { SymbolView } from 'expo-symbols';
import { Pressable, View, StyleSheet } from 'react-native';
import { Paragraph, useTheme, XStack, YStack } from 'tamagui';

import { ExternalLink } from './external-link';

const MaxContentWidth = 800;
const Spacing = {
  one: 4,
  two: 8,
  three: 16,
  five: 32,
} as const;

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({
  children,
  isFocused,
  ...props
}: TabTriggerSlotProps) {
  return (
    <Pressable {...props} style={({ pressed }) => pressed && styles.pressed}>
      <YStack
        bg={isFocused ? '$backgroundPress' : '$backgroundHover'}
        py="$1"
        px="$3"
        style={{ borderRadius: 12 }}
      >
        <Paragraph size="$2" color={isFocused ? '$color' : '$color10'}>
          {children}
        </Paragraph>
      </YStack>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  const theme = useTheme();

  return (
    <View {...props} style={styles.tabListContainer}>
      <XStack
        bg="$backgroundHover"
        py="$2"
        px="$5"
        style={{
          alignItems: 'center',
          flexGrow: 1,
          borderRadius: 32,
          maxWidth: MaxContentWidth,
        }}
        gap="$2"
      >
        <Paragraph size="$2" fontWeight="700" style={{ marginRight: 'auto' }}>
          Expo Starter
        </Paragraph>

        {props.children}

        <ExternalLink href="https://docs.expo.dev" asChild>
          <Pressable style={styles.externalPressable}>
            <Paragraph color="$blue10">Docs</Paragraph>
            <SymbolView
              tintColor={theme.color.val}
              name={{ ios: 'arrow.up.right.square', web: 'link' }}
              size={12}
            />
          </Pressable>
        </ExternalLink>
      </XStack>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    width: '100%',
    padding: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  pressed: {
    opacity: 0.7,
  },
  externalPressable: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.one,
    marginLeft: Spacing.three,
  },
});
