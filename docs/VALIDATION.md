# Validation record — 28 November 2026

## Results actually observed

| Check | Result |
|---|---|
| Clean lockfile installation (`npm ci` in an empty verification folder) | **PASS**, 873 packages installed |
| TypeScript (`tsc --noEmit`) | **PASS** |
| Automated tests | **PASS — 53 tests, 5 suites** |
| Formatting (`npm run format:check`) | **PASS** |
| Expo-compatible dependency versions (`expo install --check`) | **PASS** |
| Expo Doctor | **PASS — 18/18 checks** |
| GitHub Actions workflow, Actionlint 1.7.7 | **PASS**, no diagnostics |
| Workflow configuration and version-history unit tests | **PASS** |
| Matching tag / mismatched tag validation | Matching tag accepted; mismatched tag rejected |
| Supplied photographs | SHA-256 matches each of the four original uploaded JPGs |
| Expo Android prebuild | **PASS** |
| Gradle standalone Android release APK | **PASS — BUILD SUCCESSFUL** |
| Android APK signature verification | **PASS**, APK Signature Scheme v2 |
| Android APK 16 KiB ZIP alignment | **PASS** |
| Application ID, display name, version | Confirmed from compiled APK |
| Embedded JS bundle | Present (`assets/index.android.bundle`, 1,988,720 bytes) |
| iOS production JS/Hermes export | **PASS** (`expo export --platform ios`) |
| iOS native compilation / IPA | **NOT RUN**, requires macOS/Xcode and Apple signing |
| Install/run on physical Android or emulator | **NOT RUN** |
| GitHub Actions execution on a real repository | **NOT RUN**, no repository/access configured |
| Real GitHub Release creation and APK attachment | **NOT RUN**, no repository/access configured |
| GitHub Releases destination | **CONFIRMED:** https://github.com/axloritech/monster-energy-mobile/releases — no APK release published yet |

The application and release automation source are complete; **official distribution is not yet completed**. No claim is made that the APK has been installed on a device or published to GitHub.

## Local APK build evidence

The local build used Java 17.0.21.1, Node 20.20.2, Gradle 8.14.3, Expo SDK 54 / React Native 0.81.5, Android SDK 36, NDK 27.1.12297006 and CMake 3.22.1.

- Display name: **Monster Energy**
- Application ID: **com.monsterenergydemo.shop**
- Version name: **1.0.0**
- Version code: **1000000**
- Minimum SDK: **24** (Android 7.0)
- Target SDK: **36**
- **Local validation ABI: arm64-v8a only.** The GitHub workflow builds ARM64 + ARMv7 together; that dual-ABI workflow has not yet run on GitHub.
- Size: **31,423,408 bytes** (about 30 MiB).
- Signing: a separately generated **temporary local validation key**, not Expo's debug key. It is **not** the repository owner's persistent release key. Private signing material is not included in source delivery and is removed after verification.
- SHA-256: see [apk-sha256.txt](validation/apk-sha256.txt).
- Build: see [android-build.txt](validation/android-build.txt), including `:app:assembleRelease` and `BUILD SUCCESSFUL`.
- Native metadata: [apk-metadata.txt](validation/apk-metadata.txt).
- Signature/alignment: [apk-signature.txt](validation/apk-signature.txt).

The first local build was stopped at the final lint stage after JVM metaspace exhaustion in this 2 GB sandbox. Retrying with the compiled outputs retained, swap available, a 1.5 GB heap and 768 MB metaspace succeeded in **2m 26s**, with 317 actionable tasks (56 executed, 261 up-to-date). The workflow provides a larger 4 GB heap and 1 GB metaspace on GitHub's hosted runner. No lint checks were skipped to obtain success.

The local validation binary is not an official release and is not offered through an alternative download service. **GitHub Releases remains the only official APK distribution destination.** The owner's persistent key must sign the first public release and every later update.

## Automated coverage

Tests cover actual React Native components (with platform modules mocked) and the real Expo Router navigation implementation:

- Shop search, flavour filters, no-match reset and product/bag navigation.
- Collection filtering and deselection.
- Product size selection, plus/minus quantity, exact updated price and selected-variant add-to-bag.
- Missing product and missing image fallback.
- Empty bag, restored bag, quantity totals, remove and checkout navigation.
- Simulated order creation, bag clearing, snapshot total, order reference and confirmation.
- Empty checkout / missing order states.
- Profile order history, order detail navigation and expandable about panel.
- **Real Router flow:** Shop → Mango Loco → Bag → Checkout → Confirmation → Profile → Categories → Bag → Shop.
- Persistence across remount; storage read/write failures; successful recovery.
- Same-event duplicate checkout protection.
- Integer-kobo totals, size variants, quantity bounds, invalid/stale JSON sanitation, order history cap and search combinations.
- Release triggers, least-privilege permissions, Gradle/signing verification, draft-upload-publish ordering, no artifact-based distribution, duplicate/non-increasing release prevention.

Coverage for the explicitly instrumented **data/state/money utility modules**: 100% lines, 98.33% statements, 90.12% branches and 100% functions. This is not a claim of 100% screen or device coverage. Detailed output: [coverage.txt](validation/coverage.txt). Full automated run: [automated-tests.txt](validation/automated-tests.txt).

## Dependency/security limitations

`npm audit --omit=dev` reported **18 dependency entries: 13 moderate, 5 high, 0 critical** at the time of checking. Some are transitive/advisory propagation entries; this is **not a clean security audit**. See [dependency-audit.txt](validation/dependency-audit.txt). Forced cross-SDK dependency upgrades were not applied because native version compatibility must be preserved and tested. Review upstream Expo SDK/Router updates before production/commercial use.

No payments, payment credentials, personal delivery information, backend, analytics or real fulfilment exist in the demo. Only non-sensitive demo state is stored locally.

## Still required for official distribution

1. **DONE in follow-up:** created the public repository https://github.com/axloritech/monster-energy-mobile and pushed the complete source to `main`.
2. Create and securely back up a persistent release signing key; configure the four repository signing secrets.
3. Confirm the public application ID, authorized product imagery and final logo/icon before release.
4. Push `v1.0.0`; wait for the real GitHub build and publish job to succeed.
5. Confirm the APK appears under Release **Assets** and test downloading/installing it on a compatible physical Android device.
6. Complete [the device QA checklist](DEVICE-TEST-CHECKLIST.md), including offline launch and upgrades.

## Follow-up: source pushed to GitHub

Using the owner-authorized temporary GitHub credential, the public repository **axloritech/monster-energy-mobile** was created and the source was successfully pushed to `main`. The remote commit and exact workflow contents were verified through the GitHub API. GitHub recognizes **Android release** as an **active** workflow. See [source verification](validation/github-source-push.json).

No version tag was pushed and no GitHub Release was created. The four required repository signing secrets are not yet configured; the first official release remains pending. The PAT was used only for repository creation, source upload and verification, not committed into source or a remote URL, and its temporary local credential file was removed after the operation. Revoke that shared PAT immediately. Future release builds use GitHub’s automatically provided GITHUB_TOKEN, not that PAT.

See [RELEASING.md](RELEASING.md) for the exact signing setup and publishing procedure.
