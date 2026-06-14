module.exports = {
  testEnvironment: "node",
  transform: {
    "^.+\\.ts$": ["ts-jest", { tsconfig: "tsconfig.jest.json" }],
  },
  moduleNameMapper: {
    "^(\\.{1,2}/.+)\\.js$": "$1",
  },
  testMatch: ["**/__tests__/**/*.test.ts"],
};