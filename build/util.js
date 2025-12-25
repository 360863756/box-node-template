/* eslint-disable import/no-extraneous-dependencies */
const fs = require('fs');
const path = require('path');
const { pathToRegexp } = require('path-to-regexp');
const HtmlWebpackPlugin = require('html-webpack-plugin');

const routers = require('../router.json');
const parse = require('./parse');

const routerRegexps = routers.map((route) => ({
    path: route.path,
    html: route.html,
    regexp: pathToRegexp(route.route)
}));

function deepCreateRouter(baseDir, dir) {
    const result = {};

    const nowDir = path.join(baseDir, dir);
    const dirents = fs.readdirSync(nowDir, { withFileTypes: true });
    dirents.forEach((dirent) => {
        if (dirent.isFile() && dirent.name.indexOf('.html') > -1) {
            result[`${dir}/${dirent.name}`] = path.resolve(nowDir, dirent.name);
        } else if (dirent.isDirectory()) {
            const childResult = deepCreateRouter(baseDir, `${dir}/${dirent.name}`);
            Object.keys(childResult).forEach((key) => {
                result[key] = childResult[key];
            });
        }
    });

    return result;
}

function createRouter() {
    const entry = {};
    const plugins = [];

    // 页面文件
    routers.forEach((item) => {
        const name = `src/view/${item.html}`.replace('.html', '');
        entry[name] = path.resolve(__dirname, `../${name}.js`);
        plugins.push(
            new HtmlWebpackPlugin({
                template: entry[name].replace('.js', '.html'),
                filename: `${name}.html`,
                chunks: [name],
                inject: 'head',
                minify: {
                    removeRedundantAttributes: false
                }
            })
        );
    });

    // 组件
    const componentsResult = deepCreateRouter(path.resolve(__dirname, '../'), 'src/components');

    const workDir = `${path.resolve(__dirname, '../')}/`
        .split(path.sep)
        .join('/')
        .replace(/^[A-z]:/, '');

    Object.keys(componentsResult).forEach((key) => {
        const name = key.replace('.html', '');
        entry[name] = componentsResult[key].replace('.html', '');
        plugins.push(
            new HtmlWebpackPlugin({
                template: componentsResult[key],
                filename: componentsResult[key]
                    .split(path.sep)
                    .join('/')
                    .replace(/^[A-z]:/, '')
                    .replace(workDir, ''),
                chunks: [name],
                inject: 'body',
                minify: {
                    removeRedundantAttributes: false
                }
            })
        );
    });

    return {
        entry,
        plugins
    };
}

function onBeforeSetupMiddleware({ app }) {
    app.get('/', (req, res) => {
        parse
            .getTemplateHTML(req.originalUrl)
            .then((template) => {
                res.status(200).send(template);
            })
            .catch((err) => {
                console.error(err);
                res.status(500).end();
            });
    });

    app.get('/:shopid/checkouts/:code', async (req, res) => {
        parse
            .getTemplateHTML(req.originalUrl)
            .then((template) => {
                res.status(200).send(template);
            })
            .catch((err) => {
                console.error(err);
                if (typeof err === 'string') {
                    err = err.replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    res.status(200).set({ 'Content-Type': 'text/html' }).end(`<pre>${err}</pre>`);
                }
                res.status(500).end();
            });
    });

    app.use('*', async (req, res, next) => {
        let isMatch = false;

        // 1. 找到对应路由的文件并渲染出模版
        if (req.method === 'GET') {
            if (req.baseUrl !== '/') {
                await routerRegexps.reduce(
                    (pre, curr) =>
                        pre.then(() => {
                            const { regexp } = curr;
                            const match = regexp.exec(req.baseUrl);
                            if (match) {
                                isMatch = true;
                                parse
                                    .getTemplateHTML(req.originalUrl)
                                    .then((template) => {
                                        res.send(template);
                                    })
                                    .catch((err) => {
                                        console.error(err);
                                        if (typeof err === 'string') {
                                            err = err.replace(/</g, '&lt;').replace(/>/g, '&gt;');
                                            res.status(200).set({ 'Content-Type': 'text/html' }).end(`<pre>${err}</pre>`);
                                        }
                                        res.status(500).end();
                                    });
                            }

                            return Promise.resolve();
                        }),
                    Promise.resolve()
                );

                if (!isMatch) {
                    next();
                }
            } else {
                res.status(200).end('');
            }
        } else {
            next();
        }
    });
}

module.exports = {
    createRouter,
    onBeforeSetupMiddleware
};
