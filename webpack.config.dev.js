/* eslint-disable import/no-extraneous-dependencies */
const path = require('path');
const Webpackbar = require('webpackbar');
// const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const util = require('./build/util');
const { domain } = require('./build/parse');

const { entry, plugins } = util.createRouter();

module.exports = {
    entry: {
        ...entry,
        // Runtime code for hot module replacement
        hot: 'webpack/hot/dev-server.js',
        // Dev server client for web socket transport, hot and live reload logic
        client: 'webpack-dev-server/client/index.js?hot=true&live-reload=true',
    },
    mode: process.env.NODE_ENV,
    output: {
        clean: true,
        path: path.resolve(__dirname, './dist'),
        filename: '[name].js',
        publicPath: '/',
    },
    resolve: {
        alias: {
            '@': path.join(__dirname, './src'),
        },
        extensions: ['.json', '.js'],
    },
    devtool: 'eval-cheap-source-map',
    watch: true,
    cache: true,
    devServer: {
        client: {
            overlay: false,
        },
        static: {
            directory: path.resolve(__dirname, './dist'),
        },
        proxy: {
            '/pubassets': {
                target: `https://${domain}/pubassets`,
                changeOrigin: true,
                pathRewrite: {
                    '^/pubassets': '',
                },
            },
            '/static/': {
                target: `https://${domain}/`,
                changeOrigin: true,
                pathRewrite: {
                    '^/static/': '',
                },
            },
            '/api': {
                target: `https://${domain}/api`,
                changeOrigin: true,
                pathRewrite: {
                    '^/api': '',
                },
            },
            '/switch_locale': {
                target: `https://${domain}/switch_locale`,
                changeOrigin: true,
                pathRewrite: {
                    '^/switch_locale': '',
                },
            },
            '/cart': {
                target: `https://${domain}/cart`,
                changeOrigin: true,
                pathRewrite: {
                    '^/cart': '',
                },
            },
            '/publicshare': {
                target: `https://${domain}/publicshare`,
                changeOrigin: true,
                pathRewrite: {
                    '^/publicshare': '',
                },
            },
            '/filters:format(webp)': {
                target: `https://${domain}/filters:format(webp)`,
                changeOrigin: true,
                pathRewrite: {
                    '^/filters:format(webp)': '',
                },
            },
            '/tracking': {
                target: `https://${domain}/tracking`,
                changeOrigin: true,
                pathRewrite: {
                    '^/tracking': '',
                },
            },
            '/updatecart': {
                target: `https://${domain}/updatecart`,
                changeOrigin: true,
                pathRewrite: {
                    '^/updatecart': '',
                },
            },
            '/ping2': {
                target: `https://${domain}/ping2`,
                changeOrigin: true,
                pathRewrite: {
                    '^/ping2': '',
                },
            },
            '/quickpay': {
                target: `https://${domain}/quickpay`,
                changeOrigin: true,
                pathRewrite: {
                    '^/quickpay': '',
                },
            },
            '/auth/assets': {
                target: `https://${domain}/`,
                changeOrigin: true,
            },
            '/auth': {
                target: `https://${domain}/auth`,
                changeOrigin: true,
                pathRewrite: {
                    '^/auth': '',
                },
            },
            '/vendors': {
                target: `https://${domain}/`,
                changeOrigin: true,
            },
        },
        port: 8080,
        hot: true,
        onBeforeSetupMiddleware: util.onBeforeSetupMiddleware,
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
                        },
                    },
                ],
            },
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader', 'postcss-loader'],
            },
            {
                test: /\.less$/i,
                use: [
                    'style-loader',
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
    optimization: {
        splitChunks: {
            chunks: 'async',
            minSize: 20000,
            minRemainingSize: 0,
            minChunks: 1,
            maxAsyncRequests: 30,
            maxInitialRequests: 30,
            enforceSizeThreshold: 50000,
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
                default: {
                    minChunks: 2,
                    priority: -20,
                    reuseExistingChunk: true,
                },
            },
        },
    },
    plugins: [
        ...plugins,
        // new BundleAnalyzerPlugin(),
        new Webpackbar(),
    ],
};
