import type { ReactNode } from 'react';
import {
  Image,
  ImageSourcePropType,
  Linking,
  Platform,
  Pressable,
} from 'react-native';
import { Paragraph, SizableText, XStack, YStack } from 'tamagui';

import { Collapsible } from '../components/collapsible';

export type ExploreScreenProps = {
  tutorialImage?: ImageSourcePropType;
  reactLogo?: ImageSourcePropType;
  colorScheme?: 'light' | 'dark' | null;
  expoVersion?: string;
  expoBadgeLight?: ImageSourcePropType;
  expoBadgeDark?: ImageSourcePropType;
};

function CodeText({ children }: { children: ReactNode }) {
  return (
    <SizableText
      fontSize="$2"
      bg="$backgroundHover"
      px="$1"
      style={{ fontFamily: 'monospace', borderRadius: 8 }}
    >
      {children}
    </SizableText>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Pressable onPress={() => Linking.openURL(href)}>
      <Paragraph color="$blue10" style={{ textDecorationLine: 'underline' }}>
        {children}
      </Paragraph>
    </Pressable>
  );
}

function WebBadge({
  colorScheme,
  expoVersion,
  expoBadgeLight,
  expoBadgeDark,
}: Pick<
  ExploreScreenProps,
  'colorScheme' | 'expoVersion' | 'expoBadgeLight' | 'expoBadgeDark'
>) {
  if (Platform.OS !== 'web' || !expoBadgeLight || !expoBadgeDark) {
    return null;
  }

  return (
    <YStack p="$5" style={{ alignItems: 'center' }} gap="$2">
      {expoVersion && (
        <SizableText
          fontSize="$2"
          color="$color10"
          style={{ fontFamily: 'monospace', textAlign: 'center' }}
        >
          v{expoVersion}
        </SizableText>
      )}
      <Image
        source={colorScheme === 'dark' ? expoBadgeDark : expoBadgeLight}
        style={{ width: 123, aspectRatio: 123 / 24 }}
      />
    </YStack>
  );
}

export function ExploreScreen({
  tutorialImage,
  reactLogo,
  colorScheme,
  expoVersion,
  expoBadgeLight,
  expoBadgeDark,
}: ExploreScreenProps) {
  return (
    <YStack style={{ maxWidth: 800, flexGrow: 1 }} p="$4" gap="$5">
      <YStack gap="$3" style={{ alignItems: 'center' }} py="$6">
        <Paragraph fontSize="$6" fontWeight="600">
          Explore
        </Paragraph>
        <Paragraph color="$color10" style={{ textAlign: 'center' }}>
          This starter app includes example{'\n'}code to help you get started.
        </Paragraph>
        <Pressable
          onPress={() => Linking.openURL('https://docs.expo.dev')}
          style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
        >
          <XStack
            bg="$backgroundHover"
            px="$4"
            py="$2"
            style={{ alignItems: 'center', borderRadius: 32 }}
            gap="$1"
          >
            <Paragraph color="$blue10">Expo documentation</Paragraph>
          </XStack>
        </Pressable>
      </YStack>

      <YStack gap="$5">
        <Collapsible title="File-based routing">
          <Paragraph size="$2">
            This app has two screens: <CodeText>src/app/index.tsx</CodeText> and{' '}
            <CodeText>src/app/explore.tsx</CodeText>
          </Paragraph>
          <Paragraph size="$2">
            The layout file in <CodeText>src/app/_layout.tsx</CodeText> sets up
            the tab navigator.
          </Paragraph>
          <ExternalLink href="https://docs.expo.dev/router/introduction">
            Learn more
          </ExternalLink>
        </Collapsible>

        <Collapsible title="Android, iOS, and web support">
          <YStack
            bg="$backgroundHover"
            p="$4"
            style={{ alignItems: 'center', borderRadius: 12 }}
            gap="$2"
          >
            <Paragraph size="$2">
              You can open this project on Android, iOS, and the web. To open
              the web version, press{' '}
              <SizableText fontWeight="700">w</SizableText> in the terminal
              running this project.
            </Paragraph>
            {tutorialImage && (
              <Image
                source={tutorialImage}
                style={{
                  width: '100%',
                  aspectRatio: 296 / 171,
                  borderRadius: 12,
                }}
              />
            )}
          </YStack>
        </Collapsible>

        <Collapsible title="Images">
          <Paragraph size="$2">
            For static images, you can use the <CodeText>@2x</CodeText> and{' '}
            <CodeText>@3x</CodeText> suffixes to provide files for different
            screen densities.
          </Paragraph>
          {reactLogo && (
            <Image
              source={reactLogo}
              style={{ width: 100, height: 100, alignSelf: 'center' }}
            />
          )}
          <ExternalLink href="https://reactnative.dev/docs/images">
            Learn more
          </ExternalLink>
        </Collapsible>

        <Collapsible title="Light and dark mode components">
          <Paragraph size="$2">
            This template has light and dark mode support. The{' '}
            <CodeText>useColorScheme()</CodeText> hook lets you inspect what the
            user&apos;s current color scheme is, and so you can adjust UI colors
            accordingly.
          </Paragraph>
          <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
            Learn more
          </ExternalLink>
        </Collapsible>

        <Collapsible title="Animations">
          <Paragraph size="$2">
            This template includes an example of an animated component. The{' '}
            <CodeText>Collapsible</CodeText> component uses Tamagui animations
            to animate opening this hint.
          </Paragraph>
        </Collapsible>
      </YStack>

      <WebBadge
        colorScheme={colorScheme}
        expoVersion={expoVersion}
        expoBadgeLight={expoBadgeLight}
        expoBadgeDark={expoBadgeDark}
      />
    </YStack>
  );
}
