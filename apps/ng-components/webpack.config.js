const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const HtmlWebpackPlugin      = require('html-webpack-plugin');
const path                   = require('path');

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
  mode:  isProd ? 'production' : 'development',
  entry: './src/main.ts',

  output: {
    publicPath: 'http://localhost:3008/',
    path:       path.resolve(__dirname, 'dist'),
    filename:   '[name].js',
    clean:      true,
  },

  resolve: { extensions: ['.ts', '.js'] },

  module: {
    rules: [
      {
        test: /\.ts$/,
        use: [{
          loader: 'ts-loader',
          options: { transpileOnly: true, configFile: path.resolve(__dirname, 'tsconfig.json') },
        }],
        exclude: /node_modules/,
      },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },
    ],
  },

  plugins: [
    new ModuleFederationPlugin({
      name: 'ngComponents',
      filename: 'remoteEntry.js',
      exposes: {
        './NgButton':        './src/app/components/ng-button/ng-button.component',
        './NgCard':          './src/app/components/ng-card/ng-card.component',
        './NgInput':         './src/app/components/ng-input/ng-input.component',
        './NgBadge':         './src/app/components/ng-badge/ng-badge.component',
        './NgSpinner':       './src/app/components/ng-spinner/ng-spinner.component',
        './NgComponentsDemo':'./src/app/pages/ng-components-demo.component',
        './mount':           './src/mount',
      },
      shared: {
        '@angular/core':                    { singleton: true, strictVersion: false, requiredVersion: '^17.0.0' },
        '@angular/common':                  { singleton: true, strictVersion: false, requiredVersion: '^17.0.0' },
        '@angular/platform-browser':        { singleton: true, strictVersion: false, requiredVersion: '^17.0.0' },
        '@angular/platform-browser-dynamic':{ singleton: true, strictVersion: false, requiredVersion: '^17.0.0' },
        '@angular/forms':                   { singleton: true, strictVersion: false, requiredVersion: '^17.0.0' },
        rxjs:    { singleton: true, requiredVersion: '^7.0.0' },
        'zone.js':{ singleton: true, requiredVersion: '~0.14.0' },
      },
    }),
    new HtmlWebpackPlugin({ template: './src/index.html' }),
  ],

  watchOptions: {
    ignored: /node_modules/,
  },

  devServer: {
    port: 3008,
    static: path.resolve(__dirname, 'dist'),
    headers: { 'Access-Control-Allow-Origin': '*' },
    hot: true,
  },

  devtool: isProd ? false : 'source-map',
};
