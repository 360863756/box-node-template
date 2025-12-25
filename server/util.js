/* eslint-disable import/no-extraneous-dependencies */
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

function writeEnv() {
    fs.copyFileSync(
        path.resolve(__dirname, `../.env.${process.env.NODE_ENV}`),
        path.resolve(__dirname, `../.env`)
    );
    dotenv.config();
}

module.exports = {
    writeEnv
};