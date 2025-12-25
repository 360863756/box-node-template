import $ from 'jquery';


$.debounce = function (fn, delay) {
    let timer;
    return function () {
        const context = this;
        const args = arguments;
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(context, args);
        }, delay);
    };
};

$.fn.lazy = function (callback) {
    if ($(this).hasClass('lazyloaded') || $(this).hasClass('lazyloading')) {
        callback();
        return;
    }
    $(this).on('lazybeforeunveil', function (e) {
        if (e.target != this) return;
        callback();
    });
};

$.loading = {
    state: 0,
    $wrapper: $('<div class="loadingWrapper tw-fixed tw-inset-0 tw-bg-black tw-bg-opacity-30 tw-z-tooltip tw-flex tw-items-center tw-justify-center"><div class="spinner tw-mx-auto tw-w-16 tw-text-center"><div class="bounce1 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-white tw-rounded-full tw-inline-block" ></div ><div class="bounce2 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-white tw-rounded-full tw-inline-block"></div><div class="bounce3 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-white tw-rounded-full tw-inline-block"></div></div ></div>'),
    $inner_wrapper: $('<div class="loadingInnerWrapper tw-absolute tw-inset-0 tw-z-tooltip tw-flex tw-items-center tw-justify-center" style="text-indent:0;"><div class="spinner tw-mx-auto tw-w-16 tw-text-center"><div class="bounce bounce1 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3  tw-rounded-full tw-inline-block" ></div ><div class="bounce bounce2 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3  tw-rounded-full tw-inline-block"></div><div class="bounce bounce3 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-rounded-full tw-inline-block"></div></div ></div>'),

    show: (opt) => {
        const that = $.loading;
        if (that.state === 0) {
            if (opt && opt.selector) { // 添加可以选择某个容器进行loading,但是要重写样式进行覆盖
                $(opt.selector).prepend(that.$inner_wrapper).css({ "text-indent": "-9999px", "pointer-events": "none" });
                that.selector = opt.selector;
                that.$inner_wrapper.find(".bounce").css("background-color", $(opt.selector).css("color"));
            } else {
                $(document.body).prepend(that.$wrapper);
            }
            that.state = 1;
        }
        return that;
    },
    hide: () => {
        const that = $.loading;
        if (that.state === 1) {
            $('.loadingWrapper').remove();
            $('.loadingInnerWrapper').remove();
            that.selector && $(that.selector).css({ "text-indent": "", "pointer-events": "" });
            that.state = 0;
            that.selector = 0;
        }
        return that;
    },
    getState: () => $.loading.state

};

/**
* toast
* $.toast.show({ content: 'this is content', type: 'normal', timeOut: 2000, });
* $.toast.hide();
*/
$.toast = {
    defaultOptions: {
        content: 'this is content',
        type: 'normal',
        timeOut: 2000,
    },
    state: 0,
    style: {
        normal: 'tw-text-toast-text-normal-color tw-bg-toast-bg-normal-color',
        warning: 'tw-text-toast-text-warning-color tw-bg-toast-bg-warning-color',
        success: 'tw-text-toast-text-success-color tw-bg-toast-bg-success-color',
        error: 'tw-text-toast-text-error-color tw-bg-toast-bg-error-color',
    },
    show: (options) => {
        const that = $.toast;
        options = $.extend({}, that.defaultOptions, options);
        that.options = options;
        if (that.state === 1) {
            that.hide();
        }
        $(`<div class="tw-fixed tw-z-modal tw--translate-y-full tw-top-0 tw-left-4 tw-right-4 tw-mx-auto tw-max-w-100 tw-text-center tw-box-border tw-px-8 tw-py-3 tw-rounded-lg tw-shadow-3 tw-transform tw-transition-all tw-duration-300 tw-ease-linear ${that.style[options.type]}" id="toast"><div class="tw-text-base" id="toast-message">${options.content}</div></div>`).appendTo(document.body);
        setTimeout(() => {
            $("#toast").toggleClass('tw--translate-y-full tw-translate-y-5');
        }, 0);
        that.state = 1;
        clearTimeout(that.animationTimeout);
        clearTimeout(that.timeout);
        that.animationTimeout = setTimeout(() => {
            $("#toast").toggleClass('tw--translate-y-full tw-translate-y-5');
        }, Number(options.timeOut));
        that.timeout = setTimeout(() => {
            that.hide();
        }, Number(options.timeOut) + 300);
    },
    getState: () => $.toast.state
    ,
    hide: () => {
        const that = $.toast;
        $("#toast").remove();
        that.state = 0;
        clearTimeout(that.timeout);
        clearTimeout(that.animationTimeout);
    }
};

$.throttle = function (func, wait, mustRun) {
    let timeout,
        startTime = new Date();
    return function () {
        const context = this,
            args = arguments,
            curTime = new Date();
        clearTimeout(timeout);

        if (mustRun && curTime - startTime >= mustRun) {
            func.apply(context, args);
            startTime = curTime;
        } else {
            timeout = setTimeout(func, wait);
        }
    };
};

$.fn.slides = function (params) {
    params = params || {};
    const $slides = $(this);
    const id = $slides.data('slides-id');
    const $content = $slides.find('.slides-content');
    const $value = $slides.find('.slides-item');
    const dot = `.slides-${id}-dot`;
    const arrow = `.slides-${id}-arrow`;
    const slides = {
        init() {
            if ($slides.length && id) {
                if (slides.model.imagesQty > 1) {
                    slides.resize();
                    slides.swiping();
                    slides.arrow();
                    slides.dots();
                    slides.autoplay();
                    slides.slidesGoTo();
                }
                $slides.addClass('slides-initialized');
            }
        },
        model: {
            index: +$slides.data('slides-active') || 0,
            lastChangeIndex: +$slides.data('slides-active') || 0,
            qty: $slides.data('slides-qty'),
            imagesQty: $slides.data('slides-images-qty'),
            angle: $slides.data('slides-angle'),
            startX: 0,
            startY: 0,
            swipeLength: 0,
            verticalSwipeLength: 0,
            isMousedown: false,
            isScrolling: false,
            isSwiping: false,
            autoplay: params.autoplay || false,
            autoplaySpeed: params.autoplaySpeed || 5000,
            vertical: params.vertical || false,
            rotateDirection: params.vertical ? 'rotateX' : 'rotateY',
        },
        getIndex(i, dontReal) {
            const qty = dontReal ? slides.model.qty : slides.model.imagesQty;
            return Math.ceil((i % qty + qty) % qty);
        },
        changeSlide(i, dontAnimate) {
            let { index } = slides.model,
                { lastChangeIndex } = slides.model;
            const { angle } = slides.model,
                { vertical } = slides.model,
                { rotateDirection } = slides.model,
                deg = (vertical ? 1 : -1) * angle * i,
                nextRealIndex = slides.getIndex(index > i ? i % 1 == 0 ? i : i - 1 : i, true),
                $next = $slides.find(`.slides-item-${nextRealIndex}`),
                currentRealIndex = slides.getIndex(index, true),
                currentIndex = slides.getIndex(index),
                nextIndex = slides.getIndex(i);
            $next.find('.lazy-lazyload').removeClass("lazy-lazyload").addClass("lazyload");
            const isEndIndex = index !== i && i % 1 === 0;
            isEndIndex && $slides.trigger('beforeChange', {
                currentSlide: { realIndex: currentRealIndex, index: currentIndex, $slide: $slides.find(`.slides-item-${currentRealIndex}`) },
                nextSlide: { realIndex: nextRealIndex, index: nextIndex, $slide: $next }
            });
            $({ deg: (vertical ? 1 : -1) * angle * lastChangeIndex }).animate({ deg }, {
                duration: (dontAnimate ? 0 : 300),
                easing: 'linear',
                step(now) {
                    $content.css({ transform: `${rotateDirection}(${now}deg)` });
                },
                complete() {
                    $(".slides-item").css("z-index", "");
                    $(".slides-item").eq(i).css("z-index", "2");
                }
            });
            if (isEndIndex) {
                $(`${dot}.slides-dot-active`).removeClass('slides-dot-active');
                $(`${dot}[data-index=${slides.getIndex(i)}]`).addClass('slides-dot-active');
                $content.find('.slides-active').removeClass('slides-active');
                $next.addClass('slides-active');
                index = i;
                slides.model.index = index;
                $slides.attr('data-slides-active', i);
                $slides.trigger('afterChange', {
                    currentSlide: { realIndex: nextRealIndex, index: nextIndex, $slide: $next },
                });
            }
            lastChangeIndex = i;
            slides.model.lastChangeIndex = lastChangeIndex;
        },
        arrow() {
            $(document).off('click', arrow).on('click', arrow, function (e) {
                slides.changeSlide(slides.model.index + { prev: -1, next: 1 }[$(this).data("direction")]);
                clearInterval($slides[0].autoplayInterval);
            });
        },
        dots() {
            const { index } = slides.model;
            const { lastChangeIndex } = slides.model;
            $(document).off('click', dot).on('click', dot, function () {
                slides.changeSlide($(this).data('index') - slides.getIndex(parseInt(lastChangeIndex, 10)) + index);
                clearInterval($slides[0].autoplayInterval);
            });
        },
        swiping() {
            $slides
                .off('mousedown touchstart').on('mousedown touchstart', (e) => {
                    slides.model.isMousedown = true;
                    slides.model.startX = e.clientX !== undefined ? e.clientX : e.originalEvent.changedTouches[0].clientX;
                    slides.model.startY = e.clientY !== undefined ? e.clientY : e.originalEvent.changedTouches[0].clientY;
                    slides.model.swipeLength = slides.model.verticalSwipeLength = 0;
                    clearInterval($slides[0].autoplayInterval);
                })
                .off('mousemove touchmove').on('mousemove touchmove', $.throttle((e) => {
                    const { isMousedown } = slides.model;
                    if (isMousedown && e) {
                        const { index } = slides.model;
                        const { startX } = slides.model;
                        const { startY } = slides.model;
                        const clientX = e.clientX !== undefined ? e.clientX : e.originalEvent.changedTouches[0].clientX;
                        const clientY = e.clientY !== undefined ? e.clientY : e.originalEvent.changedTouches[0].clientY;
                        const { vertical } = slides.model;
                        const distance = vertical ? startY - clientY : startX - clientX;
                        const totalDistance = vertical ? $slides.innerHeight() : $slides.innerWidth();
                        slides.model.swipeLength = Math.round(Math.sqrt((clientX - startX) ** 2));
                        slides.model.verticalSwipeLength = Math.round(Math.sqrt((clientY - startY) ** 2));
                        $slides.addClass('slides-swiping');
                        slides.changeSlide(index + distance / totalDistance, true);
                    }
                }, 16, 16))
                .off('mouseup mouseleave touchend').on('mouseup mouseleave touchend', (e) => {
                    const { isMousedown } = slides.model;
                    if (isMousedown) {
                        const { index } = slides.model;
                        const { startX } = slides.model;
                        const { startY } = slides.model;
                        const clientX = e.clientX !== undefined ? e.clientX : e.originalEvent.changedTouches[0].clientX;
                        const clientY = e.clientY !== undefined ? e.clientY : e.originalEvent.changedTouches[0].clientY;
                        const { vertical } = slides.model;
                        slides.model.isScrolling = false;
                        slides.model.isSwiping = false;
                        slides.model.isMousedown = false;
                        const distance = vertical ? startY - clientY : startX - clientX;
                        $slides.removeClass('slides-swiping');
                        // eslint-disable-next-line no-nested-ternary
                        Math.abs(distance) > 100
                            ? distance < 0 ? slides.changeSlide(index - 1) : slides.changeSlide(index + 1)
                            : slides.changeSlide(index);
                    }
                })
                .off('click.slides').on('click.slides', (e) => {
                    const { swipeLength } = slides.model;
                    if (swipeLength > 10) {
                        e.stopImmediatePropagation();
                        e.stopPropagation();
                        e.preventDefault();
                    }
                });
            $slides[0].addEventListener('touchmove', (e) => {
                if (e) {
                    const { swipeLength } = slides.model;
                    const { verticalSwipeLength } = slides.model;
                    const { isSwiping } = slides.model;
                    if (!isSwiping && verticalSwipeLength > 10) {
                        slides.model.isScrolling = true;
                        return;
                    }
                    if (swipeLength > 10 && e.cancelable) {
                        slides.model.isSwiping = true;
                        e.preventDefault();
                    }
                }
            }, { passive: false });
        },
        autoplay() {
            if (slides.model.autoplay) {
                let { index } = slides.model;
                clearInterval($slides[0].autoplayInterval);
                $slides[0].autoplayInterval = setInterval(() => {
                    slides.changeSlide(++index);
                }, slides.model.autoplaySpeed);
            }
        },
        resize() {
            $(window).off(`resize.${id}`).on(`resize.${id}`, $.throttle(() => {
                const { index } = slides.model;
                const { angle } = slides.model;
                const { vertical } = slides.model;
                const { rotateDirection } = slides.model;
                const translateZ = (vertical ? $value.innerHeight() : $value.innerWidth()) / 2 / Math.tan(Math.PI / slides.model.qty);
                $content.css({ transform: `${rotateDirection}(${(vertical ? 1 : -1) * angle * index}deg)` });
                $value.each(function (i) { $(this).css('transform', `${rotateDirection}(${(vertical ? -1 : 1) * i * angle}deg) translateZ(${translateZ}px)`); });
            }, 16, 16)).trigger(`resize.${id}`);
        },
        slidesGoTo() {
            $slides.off('slidesGoTo').on('slidesGoTo', (e, data) => {
                const { i } = data;
                const { dontAnimate } = data;
                const { index } = slides.model;
                const imagesIndex = slides.getIndex(index);
                if (imagesIndex === i || i % 1 !== 0) { return; }
                slides.changeSlide(i - imagesIndex + index, dontAnimate);
            });
        },
    };
    slides.init();
    return $slides;
};




/* cookie 操作 */
$.getCookie = function (sName) {
    const oCrumbles = document.cookie.split(';');
    for (let i = 0; i < oCrumbles.length; i++) {
        const oPair = oCrumbles[i].split('=');
        const sKey = decodeURIComponent(oPair[0].trim());
        const sValue = oPair.length > 1 ? oPair[1] : '';
        if (sKey == sName) {
            return decodeURIComponent(sValue);
        }
    }
    return '';
};


$.setCookie = function (sName, sValue, options) {
    let sCookie = `${encodeURIComponent(sName)  }=${  encodeURIComponent(sValue)}`;
    if (options instanceof Date) {
        options = {
            expires: options,
        };
    }
    options = options || {};
    if (options.expires) {
        sCookie += `; expires=${  options.expires.toGMTString()}`;
    }
    if (options.path) {
        sCookie += `; path=${  options.path.toString()}`;
    }
    if (options.domain) {
        sCookie += `; domain=${  options.domain.toString()}`;
    }
    if (options.secure) {
        sCookie += '; secure';
    }
    document.cookie = sCookie;
};

$.delCookie = function (sName, options) {
    options = options || {};
    options.expires = new Date();
    $.setCookie(sName, '', options);
};

$.isSupportWebp =
    !![].map && document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') == 0;

//判断是否为移动端
$.isMobile = function () {
    /* 判断机型与处理 */
    const u = navigator.userAgent;
    const isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1; // android终端
    const isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); // ios终端
    return isAndroid || isiOS;
};
// 获得对象的key
$.getObjKeys = function (obj) {
    if (obj !== Object(obj)) throw new TypeError('Invalid object');
    const keys = [];
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            keys[keys.length] = key;
        }
    }
    return keys;
};


/**
 * url query param to object
 * @param {string} url
 * @returns {object} query object
 */
$.params = function (url) {
    url = url || window.location.href;
    const params = {};
    url.replace(/[?&]+([^=&]+)=([^&]*)/gi, (str, key, value) => {
        try {
            params[key] = decodeURIComponent(value);
        } catch (e) {
            params[key] = value;
        }
    });
    return params;
};

/**
 * object to query params
 * @param {object} obj
 * @returns {string} query params
 */
$.toQuery = function (obj) {
    const result = [];
    for (const k in obj) {
        result.push(`${encodeURIComponent(k)  }=${  encodeURIComponent(obj[k])}`);
    }
    return result.join('&');
};

/**
 * replace query params
 * @param {object} obj  replace obj
 * @returns {string} new url string
 */
$.replaceQuery = function (obj) {
    const currentObj = $.params();
    $.extend(currentObj, obj);
    return `${location.origin + location.pathname  }?${  $.toQuery(currentObj)}`;
};

//滚动加载方法
$.isToPageEnd = function (id) {
    const obj = $(`[data-section-id=${  id  }]`);
    const scrollTop = $(document).scrollTop(); //滚动条距离顶部的高度
    const clientHeight = $(window).height(); //当前可视的页面高度
    const scrollHeight = $(document).height(); //当前页面的总高度
    // 如果改卡片下面还有卡片或者dom,计算滚动加载需要考虑这个高度
    const toTop = scrollHeight - (obj.height() + obj.offset().top); //元素到浏览器底部的高度
    if (scrollTop + clientHeight + toTop + 100 >= scrollHeight) {
        return true;
    }
    return false;
};

// copy 兼容iphone/ipad
$.copy2Clipboard = function (text) {
    let target = document.getElementById('common_copy_input');
    if (!target) {
        $('<input>', {
            id: 'common_copy_input',
            type: 'text',
            style: 'position: absolute; left: -99999px',
        }).appendTo(document.body);
        target = document.getElementById('common_copy_input');
    }
    const $input = $('#common_copy_input');
    $input.val(text);
    if (navigator.userAgent.match(/ipad|ipod|iphone/i)) {
        $input.attr('disabled', true);
        const editable = target.contentEditable;
        const {readOnly} = target;
        target.contentEditable = true;
        target.readOnly = false;
        const range = document.createRange();
        range.selectNodeContents(target);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        target.setSelectionRange(0, 999999);
        target.contentEditable = editable;
        target.readOnly = readOnly;
    } else {
        $input.select();
    }
    document.execCommand('copy');
    $input.blur();
};