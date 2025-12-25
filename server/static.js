/* eslint-disable import/no-extraneous-dependencies */
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const express = require('express');
const cheerio = require('cheerio');

const app = express();

async function dir2Routers() {
    const html = await axios.get('http://localhost:8080/webpack-dev-server');
    const $ = cheerio.load(html.data);
    const hrefList = [];
    $('a').each(index => {
        const href = $('a').eq(index).attr('href');
        hrefList.push(href);
    });

    return hrefList.filter(item => item.indexOf('.html') > -1).map(item => ({ html: item }));
}

app.get('/router.json', async (req, res) => {
    // eslint-disable-next-line global-require
    const viewRouter = require('../router.json');
    const componentsRouter = await dir2Routers();

    res.status(200)
        .send([
            ...viewRouter,
            ...componentsRouter,
        ]);
});

app.use('*', (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Access-Control-Allow-Methods", "PUT,POST,GET,DELETE,OPTIONS");

    if (req.method.toLowerCase() === 'get') {
        if (req.originalUrl.indexOf('.json') > -1) {
            const content = fs.readFileSync(path.resolve(__dirname, `..${req.originalUrl}`), { encoding: 'utf8' });
            res.status(200).set({
                'content-type': 'application/json'
            }).end(content);
        } else {
            axios({
                url: `http://localhost:8080${req.originalUrl}`,
                method: 'GET',
            }).then(html => {
                res.status(200)
                    .set({
                        'Content-Type': 'text/plain'
                    })
                    .end(html.data);
            }).catch(() => {
                res.status(500).end();
            });
        }
    } else {
        res.status(200).end();
    }
});

app.listen(12306, () => {
    console.log('静态资源服务器启动成功');
});