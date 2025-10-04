const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  testEnvironment: "node",
  transform: {
    ...tsJestTransformCfg,
  },
  // globalSetup: "<rootDir>/tests/helper/supertest.helper.ts",
  setupFilesAfterEnv: ["<rootDir>/src/tests/helper/teardown.ts"],
};
