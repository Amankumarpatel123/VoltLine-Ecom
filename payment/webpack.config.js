const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");
const deps = require("./package.json").dependencies;

const HOST_URL = process.env.HOST_URL || "http://localhost:3000";

// STANDALONE lets this remote run entirely on its own (port 3003) for isolated
// UI development — it then uses a local cart store instead of the host's.
module.exports = (env = {}, argv) => {
  const isProd = argv.mode === "production";
  const isStandalone =
    env.standalone === true ||
    env.standalone === "true" ||
    process.env.STANDALONE === "true";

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
      alias: isStandalone
        ? // In standalone mode there is no host, so redirect the shared-store
          // import to a local instance. Components stay unchanged.
          { "host/cartStore": path.resolve(__dirname, "src/shared/localCartStore.js") }
        : {},
    },
    devServer: {
      port: 3003,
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
        name: "payment",
        filename: "remoteEntry.js",
        exposes: {
          "./PaymentApp": "./src/App.jsx",
        },
        // Consume the host's shared store (skipped in standalone via alias).
        remotes: isStandalone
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
