module.exports = {
  testDir: "./tests",
  reporter: 'html',
  use: {
    headless: true,
    baseURL: "http://localhost:56066",
    screenshot: 'on'
  }
};