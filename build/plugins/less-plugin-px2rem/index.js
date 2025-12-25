const defaultOpts = {
    rootValue: 192,
    unitPrecision: 5,
    // propList: ['font', 'font-size', 'line-height', 'letter-spacing'],
    selectorBlackList: [],
    replace: true,
    mediaQuery: false,
    minPixelValue: 0
};
const padDefaultOpts = {
    ...defaultOpts,
    widthRange: [768, 1280], // (,] 半闭区间
    rootValue: 83.4, // PC端 1920 基本宽度
};
const mobileDefaultOpts = {
    ...defaultOpts,
    widthRange: [0, 768], // (,] 半闭区间
    rootValue: 37.5, // PC端 1920 基本宽度
};

function checkPlatform(media) {
    const widthArray = media.match(/\(+[^)]+\)/g) || [];
    const widthRange = widthArray.map(widthItem => {
        const result = widthItem.match(/\(([^:]+)[:]+\s?(\d+)px\)/);
        return {
            symbolType: result[1],
            value: Number(result[2])
        };
    }) || [];

    if (widthRange.length === 1) {
        const { symbolType, value } = widthRange[0];
        if (symbolType === 'max-width') {
            // 768 < value <= 1280
            if (value <= padDefaultOpts.widthRange[1] &&
                value > mobileDefaultOpts.widthRange[1]
            ) {
                return 'pad';
            }

            if (value <= mobileDefaultOpts.widthRange[1]) {
                return 'mobile';
            }
        }

        return 'pc';
    }

    // 取范围
    let minWidth = 0;
    let maxWidth = 0;
    widthRange.forEach(item => {
        if (item.symbolType === 'max-width') {
            maxWidth = item.value;
        } else if (item.symbolType === 'min-width') {
            minWidth = item.value;
        }
    });

    // 768 <= value <= 1280
    if (maxWidth <= padDefaultOpts.widthRange[1] &&
        minWidth >= padDefaultOpts.widthRange[0]
    ) {
        return 'pad';
    }

    // value <= 768
    if (maxWidth <= mobileDefaultOpts.widthRange[1]) {
        return 'mobile';
    }

    return 'pc';
    
}

function toFixed(number, precision) {
    const multiplier = 10 ** precision + 1;
    const wholeNumber = Math.floor(number * multiplier);

    return (Math.round(wholeNumber / 10) * 10 / multiplier).toFixed(precision);
}

class MediaQueryPx2rem {
    constructor(less) {
        this.less = less;
        this.visitor = new less.visitors.Visitor(this);
    }

    run(root) {
        return this.visitor.visit(root);
    }

    visitMedia(mobileNode) {
        const platform = checkPlatform(mobileNode.features.value);
        if (platform === 'mobile') {
            this.px2rem(mobileNode.rules, mobileDefaultOpts);
        }

        if (platform === 'pad') {
            this.px2rem(mobileNode.rules, padDefaultOpts);
        }

        return mobileNode;
    }

    px2rem(node, options) {
        node.forEach(ruleNode => {
            if (ruleNode.type === 'Declaration') {
                // 继续递归
                const { value: valueNode } = ruleNode;
                const { value } = valueNode;
                const fontBase = options.rootValue;
                if (typeof value === 'string' && value.endsWith('px')) {
                    const rem = toFixed(parseFloat(value) / fontBase, options.unitPrecision);
                    valueNode.value = `${rem}rem`;
                }
            } else {
                this.px2rem(ruleNode.rules, options);
            }
        });
    }
}

module.exports = {
    install(less, pluginManager) {
        pluginManager.addVisitor(new MediaQueryPx2rem(less), 1);
    }
}; 