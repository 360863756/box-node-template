/* eslint-disable */
window.lazySizesConfig = window.lazySizesConfig || {};
window.lazySizesConfig.rias = window.lazySizesConfig.rias || {};
window.lazySizesConfig.rias.widths = [48, 180, 360, 540, 720, 900, 1024, 1280, 1366, 1440, 1536, 1600, 1920, 2056, 2560, 2732, 2880, 3072, 3200, 3840];
window.lazySizesConfig.rias.modifyOptions = function (data) {
    data.detail.width = data.detail.widths.filter(function (w) {
        return w > (window.devicePixelRatio || 1) * Math.max(data.target.offsetWidth, parseInt(data.target.getAttribute("width")) || 0);
    })[0];
};

document.addEventListener('lazybeforesizes', function(e) {
    var attrVal = e.target.getAttribute('data-srcs');
    var targetWidth = e.target.clientWidth;
    if (!attrVal) return;
    var srcs = attrVal.split(',');
    var widths = [48, 180, 360, 540, 720, 900, 1024, 1280, 1366, 1440, 1536, 1600, 1920, 2056, 2560, 2732, 2880, 3072, 3200, 3840];
    srcs = [srcs[0] || srcs[1], srcs[1] || srcs[0]];
    var availableWidths = widths.filter(function(w) {
        return w <= Math.max(targetWidth, widths[0]) * window.devicePixelRatio;
    });
    var srcset = availableWidths.map(function(w) {
        return srcs[window.innerWidth <= (window.breakpoint || 768) ? 0 : 1].replace('{width}', w) + ' ' + w + 'w';
    }).join(', ');
    e.target.setAttribute('srcset', srcset);
    e.target.setAttribute('size', targetWidth + 'px');
});
