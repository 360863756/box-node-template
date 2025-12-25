/* eslint-disable import/no-extraneous-dependencies */
const fs = require('fs');
const path = require('path');
const { glob } = require('glob');
const FormData = require('form-data');
const axios = require('axios');
const dotenv = require('dotenv');

const workspaceDir = path.resolve(__dirname, '../');

fs.copyFileSync(
    path.resolve(__dirname, `../.env.${process.env.NODE_ENV}`),
    path.resolve(__dirname, `../.env`)
);
dotenv.config();

(async () => {
    console.log('文件上传CDN中');
    const files = await glob([
        './dist/**/*.js',
        './dist/**/*.{css,png,jpeg,svg}'
    ]);

    const uploadRequest = files.map(item => {
        const formData = new FormData();

        const dirName = "14065e5c-8b99-4c55-84f5-f8360e7b10f2"
        formData.append('file', fs.createReadStream(path.join(workspaceDir, item)));
        formData.append('uuid', dirName);

        return axios
            .post(`https://www.laesletic.com/api/upload_resource`, formData, {
                headers: {
                    'Auth': 'vE6EO5PCIvemJdvk',
                    'Content-Type': 'multipart/form-data'
                }
            })
            .then(({ data }) => {
                if (data.no !== 0) throw new Error(data.data);

                console.log("upload file:", dirName + item);
                return {
                    ...data,
                    filename: item
                };
            }).catch(error => console.log(error, "err"));
    }) || [];

    const results = await Promise.all(uploadRequest);
    const data = {};
    results.forEach(result => {
        data[result.filename] = result.data;
    });

    console.log('文件上传完成');
})();
