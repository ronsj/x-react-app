const { getDefaultConfig } = require('expo/metro-config');
const { withTamagui } = require('@tamagui/metro-plugin');

const config = getDefaultConfig(__dirname, { isCSSEnabled: true });

module.exports = withTamagui(config, {
  components: ['tamagui', '@x-react-app/ui'],
  config: '../../packages/ui/tamagui.config.ts',
});
