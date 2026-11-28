const fs = require('node:fs');
const path = require('node:path');
for (const key of [
  'ANDROID_KEYSTORE_PATH',
  'ANDROID_KEYSTORE_PASSWORD',
  'ANDROID_KEY_ALIAS',
  'ANDROID_KEY_PASSWORD',
]) {
  if (!process.env[key]) throw new Error(`Missing ${key}. See docs/RELEASING.md.`);
}
if (!fs.existsSync(process.env.ANDROID_KEYSTORE_PATH))
  throw new Error('Signing keystore is missing.');
const file = path.resolve('android/app/build.gradle');
const marker = '// MONSTER_RELEASE_SIGNING';
const content = fs.readFileSync(file, 'utf8');
if (!content.includes(marker)) {
  // Last configuration wins over Expo's generated development-key release default.
  // Read secrets at build time, never interpolate them into a tracked file.
  fs.appendFileSync(
    file,
    `\n${marker}
android {
    signingConfigs {
        monsterRelease {
            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.monsterRelease
        }
    }
}
`,
  );
}
console.log('Release signing configured using environment variables.');
