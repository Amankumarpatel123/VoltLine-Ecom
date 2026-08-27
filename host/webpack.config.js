const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");
const deps = require("./package.json").dependencies;

/**
 * Remote URLs are environment-driven so the same build works in dev, staging,
 * and prod. In CI/CD you inject PRODUCT_URL / CART_URL / PAYMENT_URL at build time.
 */
const PRODUCT_URL = process.env.PRODUCT_URL || "http://localhost:3001";
const CART_URL = process.env.CART_URL || "http://localhost:3002";
const PAYMENT_URL = process.env.PAYMENT_URL || "http://localhost:3003";

module.exports = (_, argv) => {
  const isProd = argv.mode === "production";

  return {
    entry: "./src/index.js",
    mode: argv.mode || "development",
    devtool: isProd ? "source-map" : "eval-source-map",
    output: {
      // 'auto' lets each federated bundle resolve its own asset base URL.
      publicPath: "auto",
      path: path.resolve(__dirname, "dist"),
      clean: true,
    },
    resolve: { extensions: [".js", ".jsx"] },
    devServer: {
      port: 3000,
      historyApiFallback: true,
      hot: true,
      headers: { "Access-Control-Allow-Origin": "*" },
    },
    module: {
      rules: [
        {
          test: /\.jsx?$/,
          exclude: /node_modules/,
          use: "babel-loader",
        },
        {
          test: /\.css$/,
          use: ["style-loader", "css-loader"],
        },
      ],
    },
    plugins: [
      new ModuleFederationPlugin({
        name: "host",
        filename: "remoteEntry.js",
        // Host consumes the product and cart micro-frontends...
        remotes: {
          product: `product@${PRODUCT_URL}/remoteEntry.js`,
          cart: `cart@${CART_URL}/remoteEntry.js`,
          payment: `payment@${PAYMENT_URL}/remoteEntry.js`,
        },
        // ...and publishes the single source of truth for cart state.
        exposes: {
          "./cartStore": "./src/store/cartStore.js",
        },
        shared: {
          react: { singleton: true, requiredVersion: deps.react, eager: false },
          "react-dom": { singleton: true, requiredVersion: deps["react-dom"], eager: false },
          // singleton ensures every MFE shares ONE store instance.
          zustand: { singleton: true, requiredVersion: deps.zustand, eager: false },
        },
      }),
      new HtmlWebpackPlugin({ template: "./public/index.html" }),
    ],
  };
};
