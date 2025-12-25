# vite-project

模版本地化开发

## 优势

1. vite打包并内置解决兼容IE11 CSS、JS
2. 标准化PC、ipad、mobile三端开发技术栈
3. eslint + stylelint，统一代码风格，format on save
4. 热开发

## 目录说明

```bash
- .husky         husky脚本
- .temp          临时文件
- .vscode        vscode配置文
- build          脚手架依赖
- src            代码入口
    - assets     静态文件目录
    - bases      页面html目录
    - components 组件目录
    - components  代码片段目录
    - util       工具函数
    - vendor     依赖
- .env.production  线上env文件
- .env.development 开发环境env
- .env.staging     staging环境env
- router.js      路由映射
- server.js      本地开发服务器
- package.json   npm配置文件
- vite.config.js vite脚手架配置
```

## 快速开始

1. 安装vscode依赖插件
2. 安装code依赖

```bash
$> npm install
$> npm run dev    # dev
$> npm run build  # build
```

3. 完成

## 开发规范

### 一、静态资源引用方式

1. 移动静态资源至`/src/assets`目录

2. CSS/HTML代码内`/src/`即可使用

### 二、响应式开发须知

1. css内统一媒体查询（需要使用less技术栈开发）

```css
@pad: ~"only screen and (max-width: 1280px)";
@mobile: ~"only screen and (max-width: 768px)";
@media @pad {
    .html {
        font-size: 18px;
        color: '#ffffff';
        transform: translate3d(0, 0, 0);
    }
}
@media @mobile {
    .html {
        font-size: 24px;
    }
}
```

2. 入口脚本内需要统一引入脚本

```js
// xxx.js
import 'amfe-flexible';
import 'normalize.css';
```

3. 统一HTML初始化模版

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0,  maximum-scale=1, user-scalable=no">
        <title>Home</title>
    </head>
    <body>
    </body>
</html>
```

## 开发约束

1. JS文件内不允许使用art-template模版语言，需要在HTML内声明JS变量，然后在JS文件访问。
2. CSS文件内不允许使用art-template模版语言，需要在HTML内使用css变量进行注入，然后css文件内访问做判断。
3. HTML文件内使用art-template模版时，需要注意双引号是否会造成HTML解析报错。
4. HTML内引入JS请使用绝对路径。

### JS文件内访问art-template模版变量

index.html

``` html
<html>
    <head>
        <script>
            window.golangValue = {{ golang_value }}
        </script>
    </head>
</html>
```

index.js

``` javascript
document.addEventListener('DOMContentLoaded', () => {
    // 使用window访问
    console.log(window.golangValue);
});
```

### CSS文件内访问art-template模版变量

css `var()` 变量脚手架已处理IE11兼容，可放心使用。

index.html

``` html
<html>
    <head>
        <style>
            :root {
                --golang-value: {{ golang_value }};
            }
        </style>
    </head>
</html>
```

index.less

``` less
.html {
    color: var(--golang-value);
}
```

## vscode依赖插件

1. Stylelint
2. Prettier - Code formatter
3. Eslint
4. Auto Close Tag
5. Auto Rename Tag

## 第三方软件依赖

[sourcetree](https://www.sourcetreeapp.com/)：用于规范化提交commit

## 故障排除

- [vite 故障排除](https://cn.vitejs.dev/guide/troubleshooting.html)
- art-template模版解析报错 `如：emplate: page:1755: unexpected {{end}}`，可以在 `.temp/` 文件夹内找到对应代码行数并解决
