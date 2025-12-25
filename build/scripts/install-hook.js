const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const gitcommitTemplate = path.resolve(__dirname, '../../.git/gitcommit_template');

fs.copyFileSync(path.resolve(__dirname, 'git-commit-template'), gitcommitTemplate, fs.constants.COPYFILE_FICLONE);

// 设置本地commit 模版
execSync(`git config commit.template ${gitcommitTemplate}`);

