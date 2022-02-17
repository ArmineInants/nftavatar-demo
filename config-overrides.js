/* config-overrides.js */
const ImageminWebpWebpackPlugin= require("imagemin-webp-webpack-plugin");
console.log('hhhh')
module.exports = function override(config, env) {
  //do stuff with the webpack config...
  
  config.plugins.push(new ImageminWebpWebpackPlugin());
  config.cache = true;
  config.optimization = {
    runtimeChunk: 'single',
   splitChunks: {
     cacheGroups: {
       vendor: {
         test: /[\\/]node_modules[\\/]/,
         name: 'vendors',
         chunks: 'all',
       },
     },
   },
  };
  return config;
}