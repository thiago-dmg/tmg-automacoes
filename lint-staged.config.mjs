export default {
  'src/**/*.{ts,html}': ['eslint --fix', 'prettier --write'],
  'src/**/*.css': ['prettier --write'],
  '*.{json,md}': ['prettier --write'],
  'src/**/*.ts': () => 'npm test',
};
