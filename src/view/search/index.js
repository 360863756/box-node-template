import $ from 'jquery';

import { formatPrice } from '@/util/util';
import '@/util/jqueryEx';
import './index.css';
import '@/assets/css/tailwind.css';
import '@/util/imgLazy';

Number.prototype.format = function (type) {
    var formatMap = {
        amount: { n: 2, x: 3, s: ',', c: '.' },
        amount_no_decimals: { n: 0, x: 3, s: ',', c: '' },
        amount_with_comma_separator: { n: 2, x: 3, s: '.', c: ',' },
        amount_no_decimals_with_comma_separator: { n: 0, x: 3, s: '.', c: '' },
        amount_with_apostrophe_separator: { n: 2, x: 3, s: "'", c: '.' },
    };
    var config = formatMap[type] || 'amount';
    var re = '\\d(?=(\\d{' + (config.x || 3) + '})+' + (config.n > 0 ? '\\D' : '$') + ')';
    var num;
    if (config.n === 0) {
        num = this.toFixed(0);
    } else {
        num = parseFloat(this)
            .toFixed(config.n + 1)
            .slice(0, -1);
    }
    return (config.c ? num.replace('.', config.c) : num).replace(new RegExp(re, 'g'), '$&' + (config.s || ','));
};

window.SHOP_PARAMS = {
    customer_id: '',
    finance: '1',
    finance_symbol: '$',
    cdn_domain: '//' + window.RENDER_DATA.fullDomain + '/',
    shop_name: window.RENDER_DATA.seoInfo.Title,
    theme_id: '464e79bf-7f38-439f-af3f-aeac00ae0829',
    shop_id: '256886',
    shop_env: '0',
    default_img:
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==',
    template_name: 'index',
    template_type: '15',
    form_lang: {
        invalid_characters: 'Contains invalid characters',
    },
    borderRadius: false,
    product_lang: {
        added_to_cart_successfully: 'Added successfully',
        select_variant: 'Please select a variant at least',
        off: '<span>{ count }%</span> OFF',
        save_html: "Save <span class='money'>{ saved_amount }</span>",
    },
    product_settings: {
        add_to_cart_process: 'drawer',
    },
};

window.breakpoint = 960;
window.disabled_exts = [
    'global_version',
    'share_product',
    'blog_products',
    'boowc',
    'buy_on_others',
    'currency',
    'recommended_product',
    'top_products',
];
window.mapped_exts = {
    reviews: 'reviews_nova.7b916908.js',
};
window.if_can_buy = window.RENDER_DATA.ifCanbuy;

(function ($, params) {
    // 防止回退缓存
    window.addEventListener('pageshow', function (event) {
        if (event.persisted) {
            window.location.reload();
        }
    });

    // jquery ajax 统一增加请求头
    $.ajaxSettings.beforeSend = function (xhr) {
        $.getCookie('CSRF-TOKEN') && xhr.setRequestHeader('X-CSRF-Token', $.getCookie('CSRF-TOKEN'));
    };
    //ajax 响应302跳转
    $.ajaxSetup({
        global: true,
        error: function (jqXHR) {
            if (jqXHR.status == 302) {
                window.safeHref =
                    jqXHR.getResponseHeader('X-Redirect') ||
                    jqXHR.getResponseHeader('Location') ||
                    '/account/login?_returnUrl=' + encodeURI(window.location.pathname);
            }
        },
    });


    $(function () {
        // 保证C端加载
        var env = parseInt(window.SHOP_PARAMS.shop_env);
        if (!window.safeHref && env == 0) {
            // if里面的代码针对C端，B端逻辑部分在owl中
            $.sliceQuery = function (obj, path) {
                path += path.indexOf('?') === -1 ? '?' : '&';
                return path + $.toQuery(obj);
            };
            Object.defineProperty(window, 'safeHref', {
                get: function () {
                    return location.href;
                },
                set: function (value) {
                    location.href = value;
                },
                configurable: true,
            });
            location.safeReplace = function (value) {
                location.replace(value);
            };
            //b端拦截跳转
            $(document).on('click', '[data-product-id]:not(.modal)', function (event) {
                var id = $(event.target).data('product-id');
                $(document).trigger('dj.common.product.select', {
                    id: id,
                    url: $(event.target).data('product-url'),
                    variantsId: $(event.target).data('product-variants-id'),
                    variants: $(event.target).data('product-variants'),
                    product: $(event.target).data('product'),
                });
                event.stopPropagation();
                event.preventDefault();
                return false;
            });
        }
    });

    // 解决移动端a标签因为hover点击两次的问题
    document.body.addEventListener('touchstart', function () { });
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
    /* Bootstrap multiple modals scrollbar fix */
    $(document).on('hidden.bs.modal', '.modal', function () {
        $('.modal:visible').length && $(document.body).addClass('modal-open');
    });
})($, window.SHOP_PARAMS);


$(function () {
    $('#search_form_page').submit(function (event) {
        event.preventDefault();
        var qstr = encodeURI($('#search_input_page').val());
        window.location.href = '/search?q=' + qstr;
    });
    var query = window.location.search.substring(1);
    var vars = query.split('&');
  var keyword = getQueryVariable('q');

    keyword =  decodeURIComponent(keyword);
    var page = window.RENDER_DATA.products.page;
    var hasMore = true;
    var loading = false;
    var params = {
        per_page: 12,
        q: keyword,
    };
    if (keyword) {
        $('#search_input_page').val(keyword);
    }
    $(document).on(
        'scroll',
        $.throttle(
            function () {
                if (!loading && hasMore) {
                    loading = true;
                    ++page;
                    $.loading.show({ selector: '#search_results_loading' });
                    $.get('/api/search_products?' + $.toQuery($.extend({}, params, { page: page })), function (res) {
                        var resp = JSON.parse(res);
                        if (resp.no == 0) {
                            var data = resp.data;
                            var productArr = data.list;
                            for (var i = 0; i < productArr.length; i++) {
                                var item = productArr[i];
                                var _href = '/products/' + encodeURIComponent(item.Name);
                                if (item.VaritionID != 0) {
                                    _href += '?variation=' + item.VaritionID;
                                } else {
                                    _href += '?productid=' + item.ID;
                                }
                                var _html = `<div class="product-snippet ${window.RENDER_DATA.settings.product_quick_view_on
                                    ? 'tw-relative tw-pb-14 tw-h-full tw-box-border'
                                    : ''
                                    } tw-text-left" data-track-id="${item.ID}">`;
                                _html += `<a href="${_href}" class="tw-relative tw-block tw-overflow-hidden tw-w-full ${window.RENDER_DATA.settings.general_style === 'round' ? 'tw-rounded-lg' : ''
                                    } product-snippet__img-wrapper product-snippet__img-hover common__img-wrapper_lazy" style="padding-bottom: 100%;">`;
                                _html += `<img src="${item.Images[0].Url}" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover ${window.RENDER_DATA.settings.general_style === 'round' ? 'tw-rounded-lg' : ''
                                    } lazyload" `;
                                _html += 'data-sizes="auto" data-src="' + item.Images[0].Url + '">';
                                if (item.Images.length >= 2) {
                                    _html += `<img src="" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover tw-invisible ${window.RENDER_DATA.settings.general_style === 'round' ? 'tw-rounded-lg' : ''
                                        } lazyload" `;
                                    _html += 'data-sizes="auto" data-src="' + item.Images[1].Url + '">';
                                }
                                if (window.RENDER_DATA.settings.product_label_discount_on) {
                                    if (item.OriginalPrice > item.Price) {
                                        _html += `<div class="tw-absolute tw-top-2 tw-left-2 lg:tw-top-4 lg:tw-left-4 tw-uppercase tw-leading-4 lg:tw-leading-5 tw-tracking-tight tw-text-xs tw-px-1 tw-bg-discount-label-bg-color tw-text-discount-label-text-color ${window.RENDER_DATA.settings.general_style === 'round'
                                            ? 'tw-rounded-full'
                                            : ''
                                            } product-info__label product-info__header_tag">`;
                                        _html += window.macroValue.all_save + '</div>';
                                    }
                                }
                                _html += '</a>';
                                _html +=
                                    '<h3 class="tw-m-0 tw-p-0 tw-mt-5 product-snippet__title-normal dj_skin_product_list_title">';
                                _html += `<a href="${_href}" class="tw-block tw-no-underline tw-text-sm tw-text-title-color type-heading-font-family lg:tw-text-snippet-font-size tw-tracking-snippet-letter-spacing tw-leading-snippet-line-height ${window.RENDER_DATA.settings.type_snippet_text_uppercase_on ? 'tw-uppercase' : ''
                                    } lg:tw-transition-opacity lg:tw-duration-300 lg:hover:tw-opacity-60">`;
                                _html += item.Name + '</a></h3>';
                                _html +=
                                    '<div class="tw-mt-2.5 tw-text-0 tw-leading-none product-snippet__price-wrapper">';
                                _html += `<div class="tw-inline-block tw-mr-2 tw-max-w-full tw-truncate tw-text-sm tw-text-price-color lg:tw-text-price-font-size ${window.RENDER_DATA.settings.type_price_same_with === 'heading'
                                    ? 'type-heading-font-family'
                                    : 'type-text-font-family'
                                    }>`;
                                _html +=
                                    '<span class="money symbol-price" data-price="' +
                                    item.Price +
                                    '">' +
                                    formatPrice(window.RENDER_DATA.currencyRate, item.Price) +
                                    '</span></div>';
                                if (item.OriginalPrice > item.Price) {
                                    _html += `<del class="tw-inline-block tw-max-w-full tw-truncate tw-text-sm tw-text-compare-at-price-color lg:tw-text-price-font-size ${window.RENDER_DATA.settings.type_price_same_with === 'heading'
                                        ? 'type-heading-font-family'
                                        : 'type-text-font-family'
                                        } money symbol-price" data-price="${item.OriginalPrice}">`;
                                    _html += formatPrice(window.RENDER_DATA.currencyRate, item.OriginalPrice);
                                    _html += '</del>';
                                }
                                _html += '</div>'; //这里可能需要折扣信息
                                _html += `<button type="button" class="tw-w-full tw-absolute tw-inset-x-0 tw-bottom-0 tw-text-btn-bg-color tw-bg-transparent tw-border tw-border-btn-bg-color tw-text-btn-font-size tw-tracking-btn-letter-spacing ${window.RENDER_DATA.settings.type_button_same_with === 'heading'
                                    ? 'type-heading-font-family'
                                    : 'type-text-font-family'
                                    } ${window.RENDER_DATA.settings.type_button_text_uppercase_on ? 'tw-uppercase' : ''
                                    } tw-box-border tw-border-solid tw-outline-none tw-p-0 tw-h-10 tw-text-sm tw-cursor-pointer lg:hover:tw-text-btn-text-color lg:hover:tw-bg-btn-bg-color active:tw-text-btn-text-color active:tw-bg-btn-bg-color disabled:tw-opacity-40 disabled:tw-cursor-not-allowed ${window.RENDER_DATA.settings.general_style === 'round' ? 'tw-rounded' : ''
                                    } quick-shop" data-quick-shop="${item.ID
                                    }" data-track="quick_shop" data-track-product-id="${item.ID
                                    }" data-track-product-varitionid="${item.VaritionID}">`;
                                _html += window.macroValue.all_quick_shop + '</button>';
                                _html += '</div>';
                                $('#search_results').append(_html);
                            }
                            setTimeout(function () {
                                hasMore = data.list.length > 0;
                                $('#search_end')[!hasMore ? 'removeClass' : 'addClass']('tw-hidden');
                                $.loading.hide({ selector: '#search_results_loading' });
                                loading = false;
                            }, 800);
                        }
                    }).always(function () {
                        //
                    });
                }
            },
            10,
            50
        )
    );
    function getQueryVariable(variable) {
        if (!vars) {
            return '';
        }
        for (var i = 0; i < vars.length; i++) {
            var pair = vars[i].split('=');
            if (pair[0] == variable) {
                return pair[1];
            }
        }
        return '';
    }
});
