import { PropsWithChildren, useState } from 'react';
import { Paragraph, Square, XStack, YStack } from 'tamagui';

export function Collapsible({
  children,
  title,
}: PropsWithChildren & { title: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <YStack>
      <XStack
        style={{ alignItems: 'center', gap: 8, cursor: 'pointer' }}
        pressStyle={{ opacity: 0.7 }}
        onPress={() => setIsOpen((value) => !value)}
      >
        <Square
          bg="$backgroundHover"
          width={24}
          height={24}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 12,
            transform: [{ rotate: isOpen ? '-90deg' : '90deg' }],
          }}
        >
          <Paragraph fontSize={14} fontWeight="700">
            ›
          </Paragraph>
        </Square>
        <Paragraph size="$2">{title}</Paragraph>
      </XStack>
      {isOpen && (
        <YStack
          mt="$3"
          ml="$4"
          p="$4"
          bg="$backgroundHover"
          gap="$2"
          style={{ borderRadius: 12 }}
        >
          {children}
        </YStack>
      )}
    </YStack>
  );
}
