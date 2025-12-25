/* eslint-disable import/no-extraneous-dependencies */
const webpack = require('webpack');
const Server = require('webpack-dev-server');

const config = require('../webpack.config.dev');

const compiler = webpack(config);

const server = new Server(config.devServer, compiler);
server.start();
