const fs = require('node:fs');
const { version } = require('../package.json');
const changelog = fs.readFileSync('CHANGELOG.md', 'utf8');
const marker = `## ${version}\n`;
if (!changelog.includes(marker))
  throw new Error(`Add release changes under ## ${version} in CHANGELOG.md`);
const changes = changelog.split(marker)[1].split('\n## ')[0].trim();
console.log(`# Monster Energy v${version}\n\n${changes}\n
## Install on Android
1. Download **Monster-Energy-v${version}.apk** from **Assets below**.
2. Open the APK on an Android 7.0+ ARM device (64-bit ARM or ARMv7).
3. If Android asks, temporarily allow this browser or file manager to install unknown apps. Disable that permission afterwards.
4. Install and open **Monster Energy**. Expo Go is not required; all product photos and fonts are bundled.

This is an independent, unofficial shopping demo. No real payments, orders, or delivery. No payment credentials required. All prices are samples in NGN.

Verify the download with the attached SHA256SUMS.txt. GitHub Releases is the only official APK distribution destination for this project.
`);
