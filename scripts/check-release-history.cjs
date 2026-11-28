const fs = require('node:fs');
function checkReleaseHistory(tag, releases) {
  if (releases.some((r) => r.tagName === tag)) {
    throw new Error('Release already exists. Create a new version; never overwrite.');
  }
  const code = (value) => {
    const match = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(value);
    return match ? Number(match[1]) * 1000000 + Number(match[2]) * 1000 + Number(match[3]) : null;
  };
  const requested = code(tag);
  if (requested === null) throw new Error('Invalid release tag.');
  for (const release of releases) {
    const published = code(release.tagName);
    if (!release.isDraft && published !== null && requested <= published) {
      throw new Error(
        `Version must be newer than published ${release.tagName} to allow Android updates.`,
      );
    }
  }
}
module.exports = { checkReleaseHistory };
if (require.main === module) {
  checkReleaseHistory(
    process.env.RELEASE_TAG,
    JSON.parse(fs.readFileSync(process.argv[2], 'utf8')),
  );
  console.log('New release version is unique and newer than published versions.');
}
