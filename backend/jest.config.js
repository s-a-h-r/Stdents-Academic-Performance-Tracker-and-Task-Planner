{
  "testEnvironment": "node",
  "collectCoverageFrom": [
    "controllers/**/*.js",
    "services/**/*.js",
    "routes/**/*.js",
    "!controllers/**/*.test.js",
    "!services/**/*.test.js",
    "!routes/**/*.test.js"
  ],
  "testMatch": [
    "**/tests/**/*.test.js"
  ],
  "coverageThreshold": {
    "global": {
      "branches": 70,
      "functions": 70,
      "lines": 70,
      "statements": 70
    }
  }
}
