module.exports = {
    root: true,
    parser: "@babel/eslint-parser",
    parserOptions: {
        parser: "@babel/eslint-parser",
        ecmaVersion: 2020,
        sourceType: "module",
    },
    env: {
        es6: true,
        node: true,
        browser: true,
    },
    extends: ["airbnb-base", "eslint:recommended", "prettier"],
    plugins: ["@html-eslint"],
    overrides: [
        {
            files: ["*.html"],
            parser: "@html-eslint/parser",
            extends: ["plugin:@html-eslint/recommended"],
            rules: {
                "@html-eslint/require-doctype": 0,
                "@html-eslint/require-img-alt": 0,
            },
        },
    ],
    rules: {
        "no-param-reassign": 0,
        // allow paren-less arrow functions
        "arrow-parens": 0,
        // allow async-await
        "generator-star-spacing": 0,
        semi: ["error", "always"],
        "comma-dangle": ["error", "only-multiline"],
        "padded-blocks": 0,
        "one-var": 0,
        "no-return-assign": 0,
        indent: ["error", 4],
        // allow debugger during development
        "no-debugger": process.env.NODE_ENV === "production" ? 2 : 0,
        "space-before-function-paren": 0,
        "no-useless-call": 0,
        "no-unused-expressions": 0,
        "func-names": 0,
        "prefer-rest-params": 0,
        "max-len": 0,
        "@html-eslint/require-doctype": 0,
        "spaced-comment": 0,
        "no-plusplus": "off"
    },
    settings: {
        "html/indent": "tab",
        "@html-eslint/require-doctype": 0,
        "import/resolver": {
            alias: {
                map: [["@", "./src"]],
                extensions: [".json", ".js"],
            },
        },
        "import/external-module-folders": ["node_modules"],
    },
};
