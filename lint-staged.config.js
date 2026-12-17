export default {
  '*.{ts,tsx}': ['eslint --fix --max-warnings=0', 'prettier --write'],
  '*.{js,json,css,html,md,yml,yaml}': 'prettier --write'
};
