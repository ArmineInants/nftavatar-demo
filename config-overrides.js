/* config-overrides.js */
const ImageminWebpWebpackPlugin= require("imagemin-webp-webpack-plugin");

module.exports = function override(config, env) {
  //do stuff with the webpack config...
  
  config.plugins.push(new ImageminWebpWebpackPlugin());
  config.cache = true;
  return config;
}