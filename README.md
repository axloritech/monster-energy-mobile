# Monster Energy — Native Mobile Shop

A complete, offline-first **React Native / Expo / TypeScript** shopping demo for Android and iOS. Not a website, PWA, WebView or Next.js application. Product photography and fonts are bundled; no API keys, backend, network access or payment provider are needed for shopping.

**Source repository:** https://github.com/axloritech/monster-energy-mobile

**APK distribution: GitHub Releases only:** https://github.com/axloritech/monster-energy-mobile/releases

The first official APK is pending persistent signing-key setup and a successful tagged release build. No Actions artifact downloads, Expo Go installation or development commands are required for customers.

> Independent, unofficial concept. Monster Energy trademarks belong to their owners. Supplied photographs are included as provided; obtain permission before public/commercial distribution. Prices, pack sizes, descriptions and availability are demo data, not a live product catalogue. No money is charged, nothing is shipped.

## What works

- **Shop:** branded hero, local product search, collection filters, four flavour cards.
- **Collections:** Original, Ultra and Juiced; tap a collection to filter or deselect.
- **Details:** full-aspect photograph, flavour, description, 500 ml / four-pack selection, quantity, dynamic total, add-to-bag feedback and haptics where supported.
- **Bag:** product thumbnails, per-variant quantities, remove, subtotal and total.
- **Checkout:** explicit simulation, order summary, `Place Demo Order`, zero real charge.
- **Confirmation:** generated demo reference, saved order snapshot, continue-shopping actions.
- **Profile:** guest mode, latest 30 local demo orders, order detail and about/privacy information.
- **Native navigation:** Shop / Categories / Bag / Profile tabs, stack transitions, native back handling, deep links.
- Local AsyncStorage persistence with hydration, serialized saves and invalid-data recovery. Quantity cap: 24 **units of each selected size** (a four-pack counts as one unit). All money is integer kobo to avoid floating-point errors.
- Loading, empty, invalid product/order, image failure, storage failure and render-error states.

## Stack & prerequisites

- Node **20.20.x** (at least 20.19.4), npm 10; use the checked-in `package-lock.json`.
- Expo SDK 54, React Native 0.81.5, React 19.1, Hermes, Expo Router 6.
- Android native build: Java **17**, Android SDK platform/build-tools **36**, NDK **27.1.12297006**, CMake **3.22.1**. Expo/Gradle installs missing licensed SDK pieces when available.
- iOS development: macOS with Xcode and CocoaPods. iOS signing/distribution is separate and not configured here.
- Release workflow uses free GitHub-hosted Ubuntu runners within your account's available Actions allowance. Public repositories generally have free standard runners; private account minutes/quotas still apply. No EAS cloud builds.

## 1. Clone and install

Clone the public source repository:

```bash
git clone https://github.com/axloritech/monster-energy-mobile.git
cd monster-energy-mobile
npm ci
```

Or unzip this project's source into a local folder and run `npm ci` there.

## 2. Run native development

```bash
npm start
# With Android Studio SDK/emulator or a connected Android device:
npm run android
# macOS + Xcode only:
npm run ios
```

`npm start` starts the development Metro server; it is not a web app. A developer may use Expo Go with a compatible SDK, or a local development build. **Published APK users never need Expo Go or Metro.** Use an ARM emulator or build the x86_64 development ABI for an Intel emulator. Local native projects are generated from `app.config.ts`; generated `android/` and `ios/` are deliberately gitignored (Expo continuous native generation).

## 3. Verify the project

```bash
npm run typecheck
npm test
npm run release:check
# All above together:
npm run validate
```

Tests exercise the real React Native screen components with mocked native platform modules, plus cart, search, persistence and currency invariants. They are not physical-device E2E tests. See [validation record](docs/VALIDATION.md) for what was actually verified in the delivery environment.

## 4. GitHub repository setup

The public repository is **axloritech/monster-energy-mobile**. If setting up a separate fork or new repository from the source archive, create an **empty repository** without another README and substitute your own URL below. From this project directory:

```bash
git init -b main
git add .
git commit -m "Initial native Monster Energy app"
git remote add origin https://github.com/axloritech/monster-energy-mobile.git
git push -u origin main
```

Enable Actions for the repository. Public repository visibility is required if anonymous users should be able to download Releases. In a private repository, customers need repository access.

**Before the first tag, configure the four persistent Android signing secrets** using the exact commands in [docs/RELEASING.md](docs/RELEASING.md). They are repository Actions secrets, not source files. Without them, the workflow intentionally stops without publishing anything.

## 5. First release

The source starts at version `1.0.0`. After setting up signing:

```bash
git add .
git commit -m "Prepare Monster Energy v1.0.0"
git push origin main
git tag v1.0.0
git push origin v1.0.0
```

If there are no staged changes before the commit command, there is nothing to commit; continue with the push and tag. **Pushing the version tag triggers** [`.github/workflows/android-release.yml`](.github/workflows/android-release.yml).

The workflow checks out that exact tag, uses `npm ci`, runs type checks and tests, runs Expo prebuild, uses Gradle to build a standalone signed release APK, checks the signature, application ID, versions and bundled JavaScript, then names it **`Monster-Energy-v1.0.0.apk`**. It creates a draft Release, attaches/verifies the APK and checksum, and only then publishes the Release. Failure before publish leaves no public incomplete release; a failed upload attempts to remove the workflow's draft. It never overwrites existing releases or moves tags, and rejects a version that is not newer than an existing published semantic version. It does not use Actions artifacts for APK distribution.

Manual recovery is available in Actions → Android release → Run workflow → enter an **existing, unreleased** tag. Only repository maintainers use Actions; customers use Releases.

## 6. Publish subsequent versions

```bash
npm version 1.0.1 --no-git-tag-version
# Add changes under a new "## 1.0.1" heading in CHANGELOG.md.
npm run validate
git add .
git commit -m "Prepare Monster Energy v1.0.1"
git push origin main
git tag v1.0.1
git push origin v1.0.1
```

Version name comes from `package.json`; the lockfile must agree and the tag must be exactly `v` + that version. Version code is deterministic:

```text
major × 1,000,000 + minor × 1,000 + patch
1.0.0 → 1000000
1.0.1 → 1000001
1.1.0 → 1001000
2.0.0 → 2000000
```

Always release a higher version for Android upgrades. Major ≤ 2099, minor/patch ≤ 999; no prerelease/build suffixes. `0.0.0` is disallowed. Reuse the same signing key forever. Do not force-push or recreate tags. If a published binary has a problem, fix it and publish a higher version.

## 7. Download and install (customers)

1. Open the GitHub repository.
2. Select **Releases**.
3. Open the newest release.
4. Expand **Assets**.
5. Download **`Monster-Energy-vX.Y.Z.apk`**, not GitHub's automatic source-code archive.
6. Open it on an **Android 7.0+ ARM64 or ARMv7** device.
7. If Android prompts, temporarily allow the downloading browser/file manager to install unknown apps. Disable that permission afterwards. Follow your device's security guidance; do not disable Play Protect.
8. Install and open **Monster Energy**. No login, Expo Go, development commands or build tools required.

Android can warn about sideloaded apps. Only install a release from the repository you trust; the included checksum allows download verification. A different signing key or a lower version code prevents an in-place update. iPhones cannot install APK files.

## Project layout

```text
app/
  _layout.tsx                   # fonts, error boundary, provider, stack
  (tabs)/_layout.tsx            # native bottom tabs
  (tabs)/index.tsx              # shop/search/filter/hero
  (tabs)/categories.tsx
  (tabs)/bag.tsx
  (tabs)/profile.tsx
  product/[id].tsx              # product selection + add to bag
  checkout.tsx
  confirmation.tsx
  +not-found.tsx
src/
  components/                  # ProductImage, ProductCard, CartItem, Quantity, UI
  data/products.ts             # catalogue, supplied images, demo prices
  state/cart.ts                # pure reducer, totals, restore validation
  state/CartProvider.tsx        # persistence, synchronous order guard
  theme/index.ts
  utils/money.ts
assets/products/               # user's four supplied photographs
assets/branding/               # replaceable icon/splash placeholders
__tests__/                     # business and native screen tests
scripts/                       # signing setup, release checks, release notes
.github/workflows/android-release.yml
docs/RELEASING.md
docs/VALIDATION.md
app.config.ts                  # native identity + versioning source
package-lock.json              # reproducible npm installation
```

## Assets and branding

`ProductImage` always uses `contentFit="contain"` to preserve photographs. Source photographs are not cropped or replaced. Omit a product's `image` to see a neutral placeholder. Map new **static local** `require(...)` assets in `src/data/products.ts`; Metro cannot resolve dynamic filesystem image paths. The Coca-Cola image is a layout reference only and is not shipped as a product asset.

Replace `assets/branding/icon.png`, `adaptive-icon.png` (1024×1024) and `splash.png` with your authorized logo. Current artwork is a simple **M placeholder**, not a supplied official logo. Confirm your final application ID before the first public release; it is currently **`com.monsterenergydemo.shop`**, with display name **Monster Energy**. Changing the ID later creates a different app.

## Security and limitations

No secrets or financial data are requested in the app. Demo state is local, unencrypted non-sensitive storage; it is not an order service. No analytics. No production authentication, payments, fulfilment or live inventory. Signing credentials must never be committed, attached to a release or included in the source archive.

The SDK 54 dependency tree may report upstream npm advisories (including tooling and Expo Router transitive dependencies). See validation notes; review advisories and test a supported Expo SDK upgrade before production use. Do not run `npm audit fix --force` across incompatible native SDK versions.
