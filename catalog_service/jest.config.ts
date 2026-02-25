/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */

import type { Config } from "jest";

const config: Config = {
  // ✅ ESM preset (VERY IMPORTANT)
  preset: "ts-jest/presets/default-esm",

  testEnvironment: "node",

  // ✅ Only run tests from src (never dist)
  roots: ["<rootDir>/src"],

  testMatch: ["**/__test__/**/*.test.ts"],

  // ✅ Tell Jest that .ts files are ESM
  extensionsToTreatAsEsm: [".ts"],

  transform: {
    "^.+\\.ts$": [
      "ts-jest",
      {
        useESM: true,
      },
    ],
  },

  // ✅ Fix `.js` extensions in ESM imports
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },

  clearMocks: true,
  collectCoverage: true,
  verbose: true,

  coverageDirectory: "coverage",
  coveragePathIgnorePatterns: ["/node_modules", "/dist"],
  coverageProvider: "v8",

  moduleDirectories: ["node_modules", "src"],
};

export default config;
