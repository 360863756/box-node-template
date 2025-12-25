/* eslint-disable import/no-extraneous-dependencies */
const fetch = require('node-fetch');

const domain = 'www.tropry.com';

// 渲染golang模版代码
async function getTemplateHTML(url) {
    const requestOptions = {
        method: 'GET',
        headers: {
            'Cookie': '_lsession=MTY4NzY2NDE5M3xEdi1OQkFFQ180NEFBUkFCRUFBQVFfLU9BQUVHYzNSeWFXNW5EQWNBQlZOVlZVbEVCbk4wY21sdVp3d21BQ1JsTVdVeU9UazBNUzB3WXpBekxUa3hNV1F0WkROa1pTMDROVFV3TXpVNVkySXhNVFU9fElTnIxYd30Ia2EMTC-TqQ6wXQHfCqzKWnM9lliXDXBx; _session=MTY4NzY3Mzc5MXxEdi1OQkFFQ180NEFBUkFCRUFBQWJmLU9BQU1HYzNSeWFXNW5EQXdBQ21KMWVWOXViM2RmYVdRR2MzUnlhVzVuREFRQUFqRXlCbk4wY21sdVp3d0pBQWRqWVhKMFgybGtCbk4wY21sdVp3d0RBQUV3Qm5OMGNtbHVad3dMQUFseVpYUjFjbTVmZEc4R2MzUnlhVzVuREF3QUNpOWhjR2t2Y0dsdVp6ST18J2Prn01P2uVRn46FonTRixM9xoZR_kmE7M_uK_Pyqv4=',
            'x-bizctx-domain': domain,
            'x-bizctx-language': 'en',
            'x-bizctx-layout': 'NODE_BOX_TEMP',
            'x-bizctx-cc': 'US',
            'x-bizctx-country': 'United States of America',
            'x-bizctx-state': 'Virginia',
            'x-bizctx-city': 'Ashburn',
            'x-bizctx-currency': 'USD',
            'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/113.0.0.0 Safari/537.36',
            'uid': '14065e5c-8b99-4c55-84f5-f8360e7b10f2',
            'x-bizctx-uid': '14065e5c-8b99-4c55-84f5-f8360e7b10f2',
        },
    };

    const response = await fetch(`${process.env.HOST}${url}`, requestOptions);
    const { status } = response;
    const html = await response.text();
    if (status === 200) {

        return html;
    }
    return Promise.reject(html);
}

module.exports = {
    getTemplateHTML,
    domain,
};
