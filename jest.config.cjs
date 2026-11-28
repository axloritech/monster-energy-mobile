module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/__tests__/setup.ts'],
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)'],
  collectCoverageFrom: ['src/state/*.{ts,tsx}', 'src/utils/*.ts', 'src/data/*.ts'],
  // Release-workflow validation uses YAML's Node parser, not its browser ESM entry.
  moduleNameMapper: { '^yaml$': '<rootDir>/node_modules/yaml/dist/index.js' },
  clearMocks: true,
  testTimeout: 20000,
};
