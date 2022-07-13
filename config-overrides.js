/* config-overrides.js */
const ImageminWebpWebpackPlugin= require("imagemin-webp-webpack-plugin");
// const WebpackBundleAnalyzer = require("webpack-bundle-analyzer").BundleAnalyzerPlugin;

module.exports = function override(config, env) {
  //do stuff with the webpack config...
  config.plugins.push(new ImageminWebpWebpackPlugin());
  // config.plugins.push(new WebpackBundleAnalyzer());
  config.cache = true;
  // config.optimization = {
  //   runtimeChunk: 'single',
  //   splitChunks: {
  //     cacheGroups: {
  //       vendor: {
  //         test: /[\\/]node_modules[\\/]/,
  //         name: 'vendors',
  //         chunks: 'all',
  //       },
  //     },
  //   },
  // };
  return config;
}