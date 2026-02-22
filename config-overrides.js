/* config-overrides.js */
const ImageminWebpWebpackPlugin = require("imagemin-webp-webpack-plugin");
// const WebpackBundleAnalyzer = require("webpack-bundle-analyzer").BundleAnalyzerPlugin;

module.exports = function override(config, env) {
  // Do not run babel on graphql (ESM .mjs breaks under CRA's babel)
  const excludeFromBabel = [/[\\/]node_modules[\\/]graphql[\\/]/];
  const babelRule = config.module.rules.find(
    (r) => r.oneOf && r.oneOf.some((x) => x.loader && x.loader.includes("babel-loader"))
  );
  if (babelRule && babelRule.oneOf) {
    babelRule.oneOf.forEach((rule) => {
      if (rule.loader && rule.loader.includes("babel-loader") && rule.exclude) {
        rule.exclude = [rule.exclude, ...excludeFromBabel];
      }
    });

    // Run babel on headers-polyfill so optional chaining (?. ) is transpiled (CRA's default excludes node_modules)
    const babelLoaderRule = babelRule.oneOf.find(
      (r) => (r.loader && String(r.loader).includes("babel-loader")) || (r.use && r.use[0] && String(r.use[0].loader || r.use[0]).includes("babel-loader"))
    );
    const babelOptions = babelLoaderRule && (babelLoaderRule.options || (babelLoaderRule.use && babelLoaderRule.use[0] && babelLoaderRule.use[0].options));
    babelRule.oneOf.unshift({
      test: /\.m?js$/,
      include: /[\\/]node_modules[\\/]headers-polyfill[\\/]/,
      use: {
        loader: require.resolve("babel-loader"),
        options: babelOptions || {
          presets: [require.resolve("babel-preset-react-app")],
          cacheDirectory: true,
        },
      },
    });
  }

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