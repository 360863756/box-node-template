// 格式化价格
export function formatPrice(currencyRate, price) {
    return currencyRate.Position === 'left' ? `${currencyRate.Symbol}${parseFloat(price).toFixed(2)}` : `${parseFloat(price).toFixed(2)}${currencyRate.Symbol}`;
}

// 格式化价格并追加Code
export function formatPriceAppendCode(currencyRate, price) {
    return `${formatPrice(currencyRate, parseFloat(price).toFixed(2))} ${currencyRate.Value}`;
}

export function string2boolean(str = '') {
    return str.toLowerCase() === 'true';
}

export function unescapeHTML(str) {
    if (str) {
        return str.replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"');
    }
    return "";
}

export function escapeHTML(str) {
    if (str) {
        return str.replace(/"/g, '&quot;')
            .replace(/>/g, '&lt;')
            .replace(/>/g, '&gt;');
    }
    return "";
}

export function string2json(str = '') {
    return JSON.parse(str);
}

export function debounce(fn, delay) {
    let timer = null;
    return function () {
        const that = this;
        const args = arguments;
        if (timer) {
            clearTimeout(timer);
        }
        timer = setTimeout(() => {
            fn.apply(that, args);
        }, delay);
    };
}

export function escapeSelector(selector) {
    return selector.replace(/"/g, '\\"');
}

// 颜色格式转换
export function rgbStringToHex(rgbString) {
    const rgbArray = rgbString.split(',').map(Number);

    // 将颜色通道值转换为十六进制字符串
    function componentToHex(component) {
        const hex = component.toString(16);
        return hex.length === 1 ? `0${hex}` : hex;
    }

    // 将RGB颜色值的每个通道转换为十六进制
    const hexRed = componentToHex(rgbArray[0]);
    const hexGreen = componentToHex(rgbArray[1]);
    const hexBlue = componentToHex(rgbArray[2]);

    // 拼接颜色通道的十六进制值，并返回结果
    return `#${hexRed}${hexGreen}${hexBlue}`;
}


export function formatDate(date) {
    const months = [
        'Jan', 'Feb', 'Mar', 'Apr',
        'May', 'Jun', 'Jul', 'Aug',
        'Sep', 'Oct', 'Nov', 'Dec',
    ];
    date = new Date(date);
    const year = date.getFullYear();
    const month = months[date.getMonth()];
    const day = date.getDate();
    return `${month} ${day},${year}`;
}

export const staticDomain = (() => {
    if (!window.location.host || process.env.NODE_ENV === 'development') return '';
    const hostArr = window.location.host.split('.');
    hostArr[0] = 'static';
    return `//${hostArr.join('.')}`;
})();

// 是否是移动端
export const isMobile = document.body.clientWidth < 768;

// 是否是pad
export const isPad = !isMobile && document.body.clientWidth < 1280;

// 是否是pc
export const isPc = !isMobile && !isPad;

/**
 *  动态添加css
 * @param css
 */
export const addStylesToDocument = (css) => {
    const style = document.createElement('style');
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
};


/**
 * 获取字符串中的数字
 * @param {*} str
 * @returns
 */
export const getNumber = function (str) {
    str = `${str}`;
    return str.match(/\d+(\.\d+)?/g) ? Number(str.match(/\d+(\.\d+)?/g)[0]) : str;
};

export const image_padding_bottom = function (width, height, origin) {
    origin = origin || 'limit';
    if (width && height) {
        var hw_ratio = height / width;
        if (origin == 'limit') {
            if (hw_ratio < 0.62) {
                return '62%';
            } else if (hw_ratio > 1.6) {
                return '160%';
            }
        }
        return parseInt(hw_ratio * 100) + '%';
    }
    return '100%';
}

export const isSupportWebp = function () {
    return !![].map && document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') == 0;
}

export const reset_image = function (src, size) {
    var realSrc = ''
    if (src) {
        var lastDotIdx = src.lastIndexOf('.')
        if (lastDotIdx === -1) {
            realSrc = src
        } else {
            realSrc = src.substr(0, lastDotIdx)
                + "_"
                + (size || "330x")
                + (isSupportWebp ? "" : "_nw")
                + src.substr(lastDotIdx)
        }
    }
    return realSrc
};

export function isJSON(str) {
    if (typeof str == 'string') {
        try {
            JSON.parse(str);
            return true;
        } catch (e) {
            return false;
        }
    }
}

export default {
    isMobile,
    isPad,
    isPc,
    staticDomain,
    formatPrice,
    formatPriceAppendCode,
    string2boolean,
    string2json,
    debounce,
    escapeSelector,
    rgbStringToHex,
    formatDate,
    addStylesToDocument,
    getNumber,
    image_padding_bottom,
    reset_image,
    isJSON
};
