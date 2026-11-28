# Before a public release: device QA

Automated native component/router tests are included, but do not substitute for running the signed binary on real devices. This checklist is not marked complete unless actually performed.

## Android

- [ ] Install the signed GitHub Release APK on ARM64 Android 7+ and a current Android version.
- [ ] Open in airplane mode: photographs, fonts and catalogue render without Metro.
- [ ] Review 320 dp / 360 dp / large Android screens, safe areas, system navigation and larger text settings.
- [ ] Shop → search "mango" → only Mango Loco; Ultra filter with query → empty state; reset works.
- [ ] All four collections / native tabs navigate correctly.
- [ ] Details → 500 ml / 4 × 500 ml updates total; minus stops at 1; max 24 per variant.
- [ ] Add several products/sizes; bag shows correct thumbnails and totals; remove works.
- [ ] Kill/reopen app: the saved bag returns; malformed saved data does not crash startup.
- [ ] Checkout explicitly shows demo mode; no payment or address input.
- [ ] Rapid double tap Place Demo Order produces one order; bag empties; reference appears in Profile.
- [ ] Hardware Back / Android predictive back never re-places an order.
- [ ] Upgrading from a previous higher/lower version follows Android signing/version rules.
- [ ] Authorized final icon/splash artwork displays correctly at all densities.
- [ ] Download from the public repository's Releases/Assets works without Actions access.

## iOS (macOS/Xcode required)

- [ ] Generate with Expo prebuild and compile in Xcode with a configured team.
- [ ] Test iPhone safe areas, native tabs, back gestures, font scaling and haptics.
- [ ] Test an iPad portrait layout and offline photos/fonts.
- [ ] Exercise the same shopping/checkout/persistence flow above.

No iOS binary or physical-device testing is claimed by the included automated validation results.
