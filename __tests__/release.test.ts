const fs = require('node:fs');
import YAML from 'yaml';
const { checkReleaseHistory } = require('../scripts/check-release-history.cjs');
it('allows the first release and higher versions', () => {
  expect(() => checkReleaseHistory('v1.0.0', [])).not.toThrow();
  expect(() =>
    checkReleaseHistory('v1.1.0', [{ tagName: 'v1.0.9', isDraft: false }]),
  ).not.toThrow();
});
it('refuses duplicate releases, including drafts', () => {
  expect(() => checkReleaseHistory('v1.0.0', [{ tagName: 'v1.0.0', isDraft: true }])).toThrow(
    /already exists/,
  );
});
it('refuses non-increasing Android release versions', () => {
  expect(() => checkReleaseHistory('v1.0.5', [{ tagName: 'v1.1.0', isDraft: false }])).toThrow(
    /newer/,
  );
});
it('ignores unrelated tags and other draft versions', () => {
  expect(() =>
    checkReleaseHistory('v1.0.5', [
      { tagName: 'docs', isDraft: false },
      { tagName: 'v2.0.0', isDraft: true },
    ]),
  ).not.toThrow();
});
it('rejects non-semver tags', () => expect(() => checkReleaseHistory('latest', [])).toThrow());
it('has tag/manual triggers, minimal permission, signing, Gradle and staged release publishing', () => {
  const raw = fs.readFileSync('.github/workflows/android-release.yml', 'utf8');
  const workflow = YAML.parse(raw);
  expect(workflow.on.push.tags).toEqual(['v*.*.*']);
  expect(workflow.on.workflow_dispatch.inputs.tag.required).toBe(true);
  expect(workflow.permissions).toEqual({});
  expect(workflow.jobs.release.permissions).toEqual({ contents: 'write' });
  expect(raw).toContain('npm ci');
  expect(raw).toContain('expo prebuild');
  expect(raw).toContain(':app:assembleRelease');
  expect(raw).toContain('apksigner');
  expect(raw).toContain('--draft');
  expect(raw).toContain('--draft=false');
  expect(raw.indexOf('gh release upload')).toBeLessThan(raw.indexOf('--draft=false'));
  expect(raw).not.toContain('upload-artifact');
  expect(raw).not.toContain('eas build');
});
