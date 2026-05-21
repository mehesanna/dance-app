module.exports = {
  preset: 'jest-expo',

  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native|expo|@expo|expo-router|@expo/vector-icons))',
  ],

  setupFilesAfterEnv: [
    '@testing-library/jest-native/extend-expect',
  ],
};