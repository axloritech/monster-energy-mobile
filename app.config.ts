import { ExpoConfig } from 'expo/config';
import { version } from './package.json';

const parts = version.split('.').map(Number);
const [major = 0, minor = 0, patch = 0] = parts;
const versionCode = major * 1_000_000 + minor * 1_000 + patch;
if (
  !/^\d+\.\d+\.\d+$/.test(version) ||
  major > 2099 ||
  minor > 999 ||
  patch > 999 ||
  versionCode < 1
) {
  throw new Error(
    'Version must be a release semver (major <= 2099; minor/patch <= 999; not 0.0.0).',
  );
}
const config: ExpoConfig = {
  name: 'Monster Energy',
  slug: 'monster-energy-mobile',
  scheme: 'monsterenergy',
  version,
  orientation: 'portrait',
  userInterfaceStyle: 'dark',
  icon: './assets/branding/icon.png',
  newArchEnabled: true,
  platforms: ['android', 'ios'],
  android: {
    package: 'com.monsterenergydemo.shop',
    versionCode,
    adaptiveIcon: {
      foregroundImage: './assets/branding/adaptive-icon.png',
      backgroundColor: '#111310',
    },
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: true,
    blockedPermissions: [
      'android.permission.RECORD_AUDIO',
      'android.permission.SYSTEM_ALERT_WINDOW',
    ],
    allowBackup: false,
  },
  ios: {
    bundleIdentifier: 'com.monsterenergydemo.shop',
    supportsTablet: true,
    buildNumber: String(versionCode),
  },
  plugins: [
    'expo-router',
    'expo-font',
    [
      'expo-splash-screen',
      { image: './assets/branding/splash.png', imageWidth: 120, backgroundColor: '#0D0F0D' },
    ],
  ],
  experiments: { typedRoutes: true },
  extra: { demoMode: true },
};
export default config;
