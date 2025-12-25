const fs = require('fs');
const path = require('path');

const rootSrc = path.resolve(__dirname, '../');
const componentsDir = path.join(rootSrc, '/src/components');

function dir2Routers(dir) {
    const result = [];
    const dirents = fs.readdirSync(dir, { encoding: 'utf8', withFileTypes: true });
    dirents.forEach(dirent => {
        const name = path.join(dir, dirent.name);
        if (dirent.isDirectory(name)) {
            const items = dir2Routers(name);
            result.push(...items);
        } else if (dirent.name.indexOf('.html') > -1) {
            result.push({
                "html": name.replace(rootSrc, '').split(path.sep).join('/')
            });
        }
    });

    return result;
}

const copy = (sd, td) => {
    // 读取目录下的文件，返回文件名及文件类型{name: 'xxx.txt, [Symbol(type)]: 1 }
    const sourceFile = fs.readdirSync(sd, { withFileTypes: true });
    sourceFile.forEach(file => {
        // 源文件 地址+文件名
        const srcFile = path.resolve(sd, file.name);
        // 目标文件
        const tagFile = path.resolve(td, file.name);
        // 文件是目录且未创建
        if (file.isDirectory() && !fs.existsSync(tagFile)) {
            fs.mkdirSync(tagFile);
            copy(srcFile, tagFile);
        } else if (file.isDirectory() && fs.existsSync(tagFile)) {
            // 文件时目录且已存在
            copy(srcFile, tagFile);
        }
        !file.isDirectory() && fs.copyFileSync(srcFile, tagFile, fs.constants.COPYFILE_FICLONE);
    });
};

const viewRouter = require('../router.json');

const componentsRouter = dir2Routers(componentsDir);

fs.writeFileSync(path.resolve(__dirname, '../dist/router.json'), JSON.stringify([
    ...viewRouter,
    ...componentsRouter,
], null, 4));

const dir = path.resolve(__dirname, '../dist/config');

if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
}

copy(
    path.resolve(__dirname, '../src/config'),
    path.resolve(__dirname, '../dist/config')
);