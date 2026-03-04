module.exports = {
    testEnvironment: "jest-environment-jsdom",

    transform: {
        "^.+\\.(js|jsx)$": "babel-jest",
    },

    moduleNameMapper: {
        "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    },

    setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],

    moduleFileExtensions: ["js", "jsx"],

    testPathIgnorePatterns: ["/node_modules/", "/dist/"],

    collectCoverage: true,
    coverageDirectory: "coverage",
};