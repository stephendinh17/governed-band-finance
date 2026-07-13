/** @type {import('jest').Config} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/lib", "<rootDir>/src"],
  testMatch: ["**/__tests__/**/*.test.ts"],
};