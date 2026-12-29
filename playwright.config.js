const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test', screenshot: 'only-on-failure' },
});
