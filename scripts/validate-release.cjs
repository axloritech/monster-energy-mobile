const assert = require('node:assert/strict');
const fs = require('node:fs');
const { version } = require('../package.json');
const { version: lockVersion, packages } = require('../package-lock.json');
const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(version);
assert(match, 'package.json version must be canonical release semver.');
const [major, minor, patch] = match.slice(1).map(Number);
assert(major <= 2099 && minor <= 999 && patch <= 999, 'Version components out of range.');
const code = major * 1000000 + minor * 1000 + patch;
assert(code >= 1 && code <= 2100000000, 'Invalid Android versionCode.');
assert.equal(lockVersion, version, 'Run npm install --package-lock-only after updating version.');
assert.equal(packages[''].version, version, 'Root lockfile version mismatch.');
if (process.env.RELEASE_TAG)
  assert.equal(
    process.env.RELEASE_TAG,
    `v${version}`,
    'Tag must match package.json version. Never reuse a tag.',
  );
for (const file of [
  'assets/branding/icon.png',
  'assets/products/original.jpg',
  'assets/products/ultra-white.jpg',
  'assets/products/mango-loco.jpg',
  'assets/products/ultra-rosa.jpg',
])
  assert(fs.statSync(file).size > 0, `Missing asset: ${file}`);
console.log(`Validated Monster Energy v${version}; Android versionCode ${code}.`);
if (process.env.GITHUB_OUTPUT)
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `version=${version}\nversion_code=${code}\n`);
