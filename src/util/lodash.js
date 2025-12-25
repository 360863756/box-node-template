import $ from 'jquery';

$.loading = {
    state: 0,
    $wrapper: $('<div class="inner_wrapper tw-fixed tw-inset-0 tw-bg-black tw-bg-opacity-30 tw-z-tooltip tw-flex tw-items-center tw-justify-center"><div class="spinner tw-mx-auto tw-w-16 tw-text-center"><div class="bounce1 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-white tw-rounded-full tw-inline-block" ></div ><div class="bounce2 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-white tw-rounded-full tw-inline-block"></div><div class="bounce3 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-white tw-rounded-full tw-inline-block"></div></div ></div>'),
    $inner_wrapper: $('<div class="inner_wrapper tw-absolute tw-inset-0 tw-z-tooltip tw-flex tw-items-center tw-justify-center" style="text-indent:0;"><div class="spinner tw-mx-auto tw-w-16 tw-text-center"><div class="bounce bounce1 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3  tw-rounded-full tw-inline-block" ></div ><div class="bounce bounce2 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3  tw-rounded-full tw-inline-block"></div><div class="bounce bounce3 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-rounded-full tw-inline-block"></div></div ></div>'),
    show: function(opt) {
        if (this.state === 0) {
            if (opt && opt.selector) { // 添加可以选择某个容器进行loading,但是要重写样式进行覆盖
                $(opt.selector).prepend(this.$inner_wrapper).css({
                    'text-indent': '-9999px',
                    'pointer-events': 'none',
                });
                this.selector = opt.selector;
                this.$inner_wrapper.find('.bounce').css('background-color', $(opt.selector).css('color'));
            } else {
                $(document.body).prepend(this.$wrapper);
            }
            this.state = 1;
        }
        return this;
    },
    hide: function() {
        if (this.state === 1) {
            this.$wrapper.remove();
            this.$inner_wrapper.remove();
            $('.inner_wrapper').remove();
            this.selector && $(this.selector).css({ 'text-indent': '', 'pointer-events': '' });
            this.state = 0;
            this.selector = 0;
        }
        return this;
    },
    getState: function() {
        return this.state;
    },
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
    show: function(options) {
        options = $.extend({}, this.defaultOptions, options);
        this.options = options; // 本地show  options
        if (this.state === 1) {
            this.hide();
        }
        $('<div class="tw-fixed tw-z-modal tw--translate-y-full tw-top-0 tw-left-4 tw-right-4 tw-mx-auto tw-max-w-100 tw-text-center tw-box-border tw-px-8 tw-py-3 tw-rounded-lg tw-shadow-3 tw-transform tw-transition-all tw-duration-300 tw-ease-linear ' + this.style[options.type] + '" id="toast"><div class="tw-text-base" id="toast-message">' + options.content + '</div></div>').appendTo(document.body);
        setTimeout(function() {
            $('#toast').toggleClass('tw--translate-y-full tw-translate-y-5');
        }, 0);
        this.state = 1;
        const that = this;
        clearTimeout(this.animationTimeout);
        clearTimeout(this.timeout);
        this.animationTimeout = setTimeout(function() {
            $('#toast').toggleClass('tw--translate-y-full tw-translate-y-5');
        }, Number(options.timeOut));
        this.timeout = setTimeout(function() {
            that.hide();
        }, Number(options.timeOut) + 300);
    },
    getState: function() {
        return this.state;
    },
    hide: function() {
        $('#toast').remove();
        this.state = 0;
        clearTimeout(this.timeout);
        clearTimeout(this.animationTimeout);
    },
};

/* 节流防抖 */
$.throttle = function(func, wait, mustRun) {
    var timeout,
        startTime = new Date();
    return function() {
        var context = this,
            args = arguments,
            curTime = new Date();
        clearTimeout(timeout);
        // 如果达到了规定的触发时间间隔，触发 handler
        if (mustRun && curTime - startTime >= mustRun) {
            func.apply(context, args);
            startTime = curTime; // 没达到触发间隔，重新设定定时器
        } else {
            timeout = setTimeout(func, wait);
        }
    };
};
/**
 * @param fn {Function}   实际要执行的函数
 * @param delay {Number}  延迟时间，单位是毫秒（ms）
 * @return {Function}     返回一个“防反跳”了的函数
 */
$.debounce = function(fn, delay) {
    // 定时器，用来 setTimeout
    var timer;
    // 返回一个函数，这个函数会在一个时间区间结束后的 delay 毫秒时执行 fn 函数
    return function() {
        // 保存函数调用时的上下文和参数，传递给 fn
        var context = this;
        var args = arguments;
        // 每次这个返回的函数被调用，就清除定时器，以保证不执行 fn
        clearTimeout(timer);
        // 当返回的函数被最后一次调用后（也就是用户停止了某个连续的操作），
        // 再过 delay 毫秒就执行 fn
        timer = setTimeout(function() {
            fn.apply(context, args);
        }, delay);
    };
};
