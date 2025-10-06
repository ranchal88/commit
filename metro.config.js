const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Asegura que Metro incluya los archivos .mp4
config.resolver.assetExts.push('mp4');

module.exports = config;
