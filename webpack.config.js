/* eslint-disable import/no-extraneous-dependencies */
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const util = require('./build/util');

const { entry, plugins } = util.createRouter();

module.exports = {
    entry,
    output: {
        clean: true,
        path: path.resolve(__dirname, './dist'),
        filename: '[chunkhash:16]-[id].js',
        publicPath: '{{static_domain}}/pubassets/static/14065e5c-8b99-4c55-84f5-f8360e7b10f2/',
    },
    mode: 'production',
    resolve: {
        alias: {
            '@': path.join(__dirname, './src'),
        },
        extensions: ['.json', '.js'],
    },
    module: {
        rules: [
            {
                test: /\.html$/,
                use: [
                    {
                        loader: 'html-loader',
                        options: {
                            sources: false,
                            minimize: {
                                caseSensitive: true,
                                collapseWhitespace: true,
                                conservativeCollapse: true,
                                keepClosingSlash: true,
                                minifyCSS: false,
                                minifyJS: true,
                                removeComments: true,
                                removeRedundantAttributes: false,
                                removeScriptTypeAttributes: true,
                                removeStyleLinkTypeAttributes: true,
                            }
                        }
                    }
                ]
            },
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: 'babel-loader',
            },
            {
                test: /\.css$/i,
                use: [MiniCssExtractPlugin.loader, 'css-loader', 'postcss-loader'],
            },
            {
                test: /\.less$/i,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                    'postcss-loader',
                    {
                        loader: 'less-loader',
                        options: {
                            lessOptions: {
                                plugins: [
                                    // eslint-disable-next-line global-require
                                    require('./build/plugins/less-plugin-px2rem/index'),
                                ],
                            },
                        },
                    },
                ],
            },
        ],
    },
    plugins: [
        ...plugins,
        new MiniCssExtractPlugin({
            filename: '[chunkhash:16]-[id].css',
            linkType: 'text/css',
        }),
    ],
    optimization: {
        minimize: true,
        minimizer: [new TerserPlugin(), new CssMinimizerPlugin()],
        splitChunks: {
            minChunks: 1,
            cacheGroups: {
                vendors: {
                    chunks: 'all',
                    test: /[\\/]node_modules[\\/]/,
                },
                tailwind: {
                    name: 'chunk-tailwind',
                    chunks: 'all',
                    test: /tailwind\.css/,
                },
                countries: {
                    name: 'countries',
                    chunks: 'all',
                    test: /countries\.js/,
                },
                countries_v1: {
                    name: 'countries_v1',
                    chunks: 'all',
                    test: /countries_v1\.js/,
                },
                checkout_set: {
                    name: 'checkout_set',
                    chunks: 'all',
                    test: /checkout_set\.css/,
                },
            },
        },
    },
};
