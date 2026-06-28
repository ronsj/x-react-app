import type { TamaguiBuildOptions } from '@tamagui/core';

export default {
  components: ['tamagui', '@pickle-q/ui'],
  config: '../../packages/ui/tamagui.config.ts',
  outputCSS: './public/tamagui.generated.css',
} satisfies TamaguiBuildOptions;
