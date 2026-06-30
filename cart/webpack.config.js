const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");
const deps = require("./package.json").dependencies;

const HOST_URL = process.env.HOST_URL || "http://localhost:3000";
const STANDALONE = process.env.STANDALONE === "true";

module.exports = (_, argv) => {
  const isProd = argv.mode === "production";

  return {
    entry: "./src/index.js",
    mode: argv.mode || "development",
    devtool: isProd ? "source-map" : "eval-source-map",
    output: {
      publicPath: "auto",
      path: path.resolve(__dirname, "dist"),
      clean: true,
    },
    resolve: {
      extensions: [".js", ".jsx"],
      alias: STANDALONE
        ? { "host/cartStore": path.resolve(__dirname, "src/shared/localCartStore.js") }
        : {},
    },
    devServer: {
      port: 3002,
      historyApiFallback: true,
      hot: true,
      headers: { "Access-Control-Allow-Origin": "*" },
    },
    module: {
      rules: [
        { test: /\.jsx?$/, exclude: /node_modules/, use: "babel-loader" },
        { test: /\.css$/, use: ["style-loader", "css-loader"] },
      ],
    },
    plugins: [
      new ModuleFederationPlugin({
        name: "cart",
        filename: "remoteEntry.js",
        exposes: {
          "./CartApp": "./src/App.jsx",
        },
        remotes: STANDALONE
          ? {}
          : { host: `host@${HOST_URL}/remoteEntry.js` },
        shared: {
          react: { singleton: true, requiredVersion: deps.react },
          "react-dom": { singleton: true, requiredVersion: deps["react-dom"] },
          zustand: { singleton: true, requiredVersion: deps.zustand },
        },
      }),
      new HtmlWebpackPlugin({ template: "./public/index.html" }),
    ],
  };
};
