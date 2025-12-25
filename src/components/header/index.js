import './index.css';
import $ from 'jquery';
import { addStylesToDocument } from '@/util/util';
import '@/util/lodash';
import '@/assets/css/sepFont.css';

$('#card_draw').on('click', () => {
    if (window.headerSetting.globalConfig.cart_settings_click === 'page') {
        window.location.href = '/cart';
    } else {
        window.$(document).trigger('cart-drawer');
    }
});

$('#mobileCar').on('click', () => {
    if (window.headerSetting.globalConfig.cart_settings_click === 'page') {
        window.location.href = '/cart';
    } else {
        window.$(document).trigger('cart-drawer');
    }
});

function listToTree(list) {
    const map = {};
    let node;
    const tree = [];
    for (let i = 0; i < list.length; i++) {
        map[list[i].ID] = list[i];
        list[i].children = [];
    }
    for (let i = 0; i < list.length; i += 1) {
        node = list[i];
        if (node.ParentID !== 1) {
            map[node.ParentID].children.push(node);
        } else {
            tree.push(node);
        }
    }
    return tree;
}

$(() => {
    const _lang = window.headerSetting.currentLanguage;
    const sever_langs = window.headerSetting.supportLanguage;
    const arr = [
        { lang: 'en', code: 'en-US', name: 'English' },
        { lang: 'de', code: 'de-DE', name: 'Deutsch' },
        { lang: 'fr', code: 'fr-FR', name: 'Français' },
        { lang: 'es', code: 'es-ES', name: 'Español' },
        { lang: 'nl', code: 'nl-NL', name: 'Nederland' },
        { lang: 'pt', code: 'pt-PT', name: 'Português' },
        { lang: 'pl', code: 'pl-PL', name: 'Polski' },
        { lang: 'it', code: 'it-IT', name: 'Italiano' },
        { lang: 'sv', code: 'sv-SE', name: 'Svenska' },
        { lang: 'ar', code: 'ar-AR', name: 'العربيّة' },
    ];
    const langs = [];
    $('.lang-select').empty();
    var _html = '';
    for (var i = 0; i < arr.length; i++) {
        for (var k = 0; k < sever_langs.length; k++) {
            if (arr[i].lang === sever_langs[k]) {
                langs.push(arr[i]);
                _html += `<li class="lang-select-item lang-${arr[i].lang}" data-short-hand="${arr[i].lang}" data-full-name="${arr[i].code}"><a href="/switch_locale?locale=${arr[i].lang}">${arr[i].name}</a></li>`;
            }
        }
    }
    $('.lang-select').html(_html);
    $('.lang-select-item').removeClass('lang-select-item__selected');
    let select_lang = 'English';
    for (var i = 0; i < langs.length; i++) {
        if (_lang === langs[i].lang) {
            select_lang = langs[i].name;
            $(`.lang-${langs[i].lang}`).addClass('lang-select-item__selected');
        }
    }
    $('.lang-select_label').html(select_lang);
    $('.plugin__translate-header').removeClass('d-none');

    // 弹窗组装菜单公告插件坑位
    const menus = window.headerSetting.menu.menu_id && JSON.parse(window.headerSetting.menu.menu_id.Code);
    const menus_mobile =
        window.headerSetting.menu.mobile_menu_id && JSON.parse(window.headerSetting.menu.mobile_menu_id.Code);
    const list = listToTree(menus);
    const list_mobile = listToTree(menus_mobile);
    const general_style = window.headerSetting.globalConfig.general_style === 'round' ? 'lg:tw-rounded-lg' : '';
    var _html = '';
    for (var i = 0; i < list.length; i++) {
        var item = list[i];
        var _class = '';
        if (item.children.length > 0) {
            _class = 'header__menu-openable';
        }
        _html += `<li class="tw-group tw-h-full tw-py-4 lg:tw-p-0 lg:tw-mx-4 ${_class} header__menu-item header__menu-transition">`;
        _html += `<a href="${item.URL}" class="tw-relative tw-flex tw-items-center tw-h-full tw-text-inherit tw-no-underline header__submenu-title">`;
        _html += `<span class="tw-flex-1">${item.Title}</span>`;
        _html += '</a>';
        if (item.children.length > 0) {
            _html += `<ul class="lg:tw-absolute tw-hidden lg:tw-flex lg:tw-m-0 tw-p-0 lg:tw-pl-10 lg:tw-pr-0 lg:tw-py-7 lg:tw-invisible lg:group-hover:tw-visible lg:tw-opacity-0 lg:group-hover:tw-opacity-100 lg:tw-bg-bg-color lg:tw-z-popover lg:tw-shadow-3 lg:tw-text-text-color lg:tw-text-text-font-size type-text-font-family lg:tw-leading-text-line-height ${general_style} tw-text-left tw-list-none header-transition header__menu-item-second header__submenu">`;
            for (var k = 0; k < item.children.length; k++) {
                var child = item.children[k];
                _html +=
                    '<li class="lg:tw-transform lg:tw-translate-y-3 lg:group-hover:tw-translate-y-0 lg:tw-opacity-0 lg:group-hover:tw-opacity-100">';
                _html += `<a class="tw-text-inherit tw-block tw-py-4 lg:tw-py-2 lg:tw-max-w-50 lg:tw-mr-10 tw-cursor-pointer lg:hover:tw-opacity-40 tw-no-underline lg:tw-normal-case" href="${child.URL}">`;
                _html += child.Title;
                _html += '</a></li>';
            }
            _html += '</ul>';
        }
        _html += '</li>';
    }
    $('.header-menu-pc').html(_html);
    _html = '';
    for (var i = 0; i < list_mobile.length; i++) {
        var item = list_mobile[i];
        var _class = '';
        if (item.children.length > 0) {
            _class = 'header__menu-openable';
        }
        _html += `<li class="tw-group tw-h-full tw-py-4 lg:tw-p-0 lg:tw-mx-4 ${_class} header__menu-item header__menu-transition">`;
        _html += `<a href="${item.URL}" class="tw-relative tw-flex tw-items-center tw-h-full tw-text-inherit tw-no-underline header__submenu-title">`;
        _html += `<span class="tw-flex-1">${item.Title}</span>`;
        _html += '</a>';
        if (item.children.length > 0) {
            _html += `<ul class="lg:tw-absolute tw-hidden lg:tw-flex lg:tw-m-0 tw-p-0 lg:tw-pl-10 lg:tw-pr-0 lg:tw-py-7 lg:tw-invisible lg:group-hover:tw-visible lg:tw-opacity-0 lg:group-hover:tw-opacity-100 lg:tw-bg-bg-color lg:tw-z-popover lg:tw-shadow-3 lg:tw-text-text-color lg:tw-text-text-font-size type-text-font-family lg:tw-leading-text-line-height ${general_style} tw-text-left tw-list-none header-transition header__menu-item-second header__submenu">`;
            for (var k = 0; k < item.children.length; k++) {
                var child = item.children[k];
                _html +=
                    '<li class="lg:tw-transform lg:tw-translate-y-3 lg:group-hover:tw-translate-y-0 lg:tw-opacity-0 lg:group-hover:tw-opacity-100">';
                _html += `<a class="tw-text-inherit tw-block tw-py-4 lg:tw-py-2 lg:tw-max-w-50 lg:tw-mr-10 tw-cursor-pointer lg:hover:tw-opacity-40 tw-no-underline lg:tw-normal-case" href="${child.URL}">`;
                _html += child.Title;
                _html += '</a></li>';
            }
            _html += '</ul>';
        }
        _html += '</li>';
    }
    $('.header-menu-mobile').html(_html);
    _html = '';
    for (var i = 0; i < list_mobile.length; i++) {
        var item = list_mobile[i];
        var _class = '';
        if (item.children.length > 0) {
            _class = 'header__menu-openable';
        }
        let url = item.URL;
        if (item.URL == '/categories/') {
            url += item.Type == '' ? '' : item.Type;
        }
        _html += `<li class="tw-group tw-h-full tw-py-4 lg:tw-p-0 lg:tw-mx-4 ${_class} header__menu-item header__menu-transition">`;
        _html += `<a href="${url}" class="tw-relative tw-flex tw-items-center tw-h-full tw-text-inherit tw-no-underline header__submenu-title">`;
        _html += `<span class="tw-flex-1">${item.Title}</span>`;
        _html += '</a>';
        if (item.children.length > 0) {
            _html += `<ul class="lg:tw-absolute tw-hidden lg:tw-flex lg:tw-m-0 tw-p-0 lg:tw-pl-10 lg:tw-pr-0 lg:tw-py-7 lg:tw-invisible lg:group-hover:tw-visible lg:tw-opacity-0 lg:group-hover:tw-opacity-100 lg:tw-bg-bg-color lg:tw-z-popover lg:tw-shadow-3 lg:tw-text-text-color lg:tw-text-text-font-size type-text-font-family lg:tw-leading-text-line-height ${general_style} tw-text-left tw-list-none header-transition header__menu-item-second header__submenu">`;
            for (var k = 0; k < item.children.length; k++) {
                var child = item.children[k];
                _html +=
                    '<li class="lg:tw-transform lg:tw-translate-y-3 lg:group-hover:tw-translate-y-0 lg:tw-opacity-0 lg:group-hover:tw-opacity-100">';
                _html += `<a class="tw-text-inherit tw-block tw-py-4 lg:tw-py-2 lg:tw-max-w-50 lg:tw-mr-10 tw-cursor-pointer lg:hover:tw-opacity-40 tw-no-underline lg:tw-normal-case" href="${child.URL}">`;
                _html += child.Title;
                _html += '</a></li>';
            }
            _html += '</ul>';
        }
        _html += '</li>';
    }
    $('.header-menu-mobile').html(_html);
});

$(() => {
    let _tk = '';
    _tk = getQueryVariable('tk');
    _tk = _tk == false ? '' : _tk;
    if (_tk != '') {
        $('.cart-href').attr('href', `/cart?tk=${_tk}`);
    }

    function getQueryVariable(variable) {
        const query = window.location.search.substring(1);
        const vars = query.split('&');
        if (!vars) {
            return false;
        }
        for (let i = 0; i < vars.length; i++) {
            const pair = vars[i].split('=');
            if (pair[0] == variable) {
                return pair[1];
            }
        }
        return false;
    }

    $('#search_form').submit((event) => {
        event.preventDefault();
        const qstr = encodeURI($('#search_input').val());
        window.location.href = `/search?q=${qstr}`;
    });
    $('#search_form_expand').submit((event) => {
        event.preventDefault();
        const qstr = encodeURI($('#search_input_expand').val());
        window.location.href = `/search?q=${qstr}`;
    });
    $('#search_form_phone').submit((event) => {
        event.preventDefault();
        const qstr = encodeURI($('#search_input_phone').val());
        window.location.href = `/search?q=${qstr}`;
    });
    $.fn.header = function () {
        const $body = $('body');
        const $doc = $(document);
        const isMobile = $(window).width() < window.breakpoint;
        const $section = $('[data-section-id="header"]');
        const $placeholder = $section.find('.header__placeholder');
        const $header = $section.find('.header');
        const $headerNav = $section.find('.header__nav');
        const { enable_sticky_header } = window.headerSetting.data.general_settings;
        const $sale_alert = $('.sale_alert-div');
        return {
            init() {
                this.menu();
                this.cart();
                this.customer();
                this.fixed();
                this.search();
                this.mask();
                this.language();
            },
            menu() {
                $(document)
                    .off('click', '.header__toggle')
                    .on('click', '.header__toggle', (e) => {
                        e.preventDefault();
                        const $drawer = $section.find('.header__drawer');
                        $drawer.removeClass('tw-hidden');
                        setTimeout(() => {
                            $drawer
                                .removeClass('tw--translate-x-full tw-opacity-0')
                                .addClass('tw-opacity-100 tw-translate-x-0');
                            $body.addClass('tw-overflow-hidden');
                        }, 10);
                    });
                $body.off('click', '.header__drawer-close').on('click', '.header__drawer-close', (e) => {
                    e.preventDefault();
                    const $drawer = $section.find('.header__drawer');
                    $drawer
                        .removeClass('tw-opacity-100 tw-translate-x-0')
                        .addClass('tw--translate-x-full tw-opacity-0');
                    setTimeout(() => {
                        $drawer.addClass('tw-hidden');
                    }, 250);
                    $body.removeClass('tw-overflow-hidden');
                });
                $body
                    .off('click', '.header__drawer .header__menu-openable')
                    .on('click', '.header__drawer .header__menu-openable', function (e) {
                        e.preventDefault();
                        e.stopPropagation();
                        $('.header__menu-open>.header__submenu-title').addClass('tw-hidden');
                        $(this)
                            .removeClass('header__menu-openable')
                            .addClass('header__menu-open')
                            .siblings('.header__menu-item')
                            .addClass('tw-hidden');
                    });
                $body
                    .off('click', '.header__menu-open>.header__submenu-title')
                    .on('click', '.header__menu-open>.header__submenu-title', function (e) {
                        e.preventDefault();
                        e.stopPropagation();
                        const $submenu = $(this).parent('.header__menu-open');
                        $submenu
                            .removeClass('header__menu-open')
                            .addClass('header__menu-openable')
                            .siblings('.header__menu-item')
                            .removeClass('tw-hidden');
                        $('.header__menu-open>.header__submenu-title').removeClass('tw-hidden');
                    });
            },
            fixed() {
                if (enable_sticky_header || isMobile) {
                    $(window).on(
                        'scroll',
                        (window.header_fix = function () {
                            const headerHeight = $header.outerHeight();
                            const ifFixed = $(window).scrollTop() > $section.find('.header__wrapper').outerHeight();
                            $placeholder.css({ 'min-height': headerHeight });
                            $header
                                .toggleClass(
                                    'tw-fixed tw-z-fixed tw-top-0 tw-shadow-5 header__border-color-hide header__fixed',
                                    ifFixed
                                )
                                .toggleClass('header__border-color', !ifFixed);
                            $sale_alert.toggleClass('fixed-show', ifFixed);
                        })
                    );
                    $(window).resize(() => {
                        window.header_fix();
                    });
                    window.header_fix();
                    return;
                }
                window.header_fix = null;
            },
            customer() {
                $body.off('click', '.header__logout').on('click', '.header__logout', (e) => {
                    $.ajax({
                        type: 'POST',
                        dataType: 'json',
                        url: '/auth/logout',
                        data: {},
                        success(data) {
                            // 退出登陆埋点
                            $(document.body).trigger('dj.logout');
                            window.location.reload();
                        },
                        error() {
                            window.location.reload();
                        },
                    });
                });
            },
            cart() {
                window
                    .$(document)
                    .on('dj.common.cart.change update_header_cart', () => {
                        let _tk = '';
                        _tk = getQueryVariable('tk');
                        _tk = _tk == false ? '' : _tk;
                        $.ajax({
                            type: 'GET',
                            dataType: 'json',
                            contentType: 'application/json; charset=utf-8',
                            url: `/api/cart/available?_=${new Date().getTime()}${_tk == '' ? '' : `&tk=${_tk}`}`,
                            success(res) {
                                if (res.data && res.data.AmountLimitTip.length > 0) {
                                    $.toast.show({
                                        content: res.data.AmountLimitTip,
                                        type: 'warning',
                                    });
                                }
                                const count = res.data.OrderItems ? res.data.OrderItems.length : 0;
                                $('.header__cart_count').html(count);
                                if (count > 0) {
                                    $('.header__cart_bubble').removeClass('tw-hidden');
                                } else {
                                    $('.header__cart_bubble').addClass('tw-hidden');
                                }
                            },
                        });
                    })
                    .trigger('update_header_cart');
            },
            mask() {
                $doc.on('click.drawer_open', '.drawer_open', (e) => {
                    if ($(e.target)[0].tagName.toLowerCase() == 'body') {
                        $('body').removeClass('tw-overflow-hidden drawer_open');
                    }
                });
                $doc.on('click', '.drawer_close', () => {
                    $body.trigger('click.drawer_open');
                });
            },
            search() {
                $doc.on('click', '#search_expand_btn', () => {
                    $('body').addClass('tw-overflow-hidden drawer_open');
                });
            },
            language() {
                $('.plugin_translate .lang-select_label')
                    .off('click')
                    .on('click', function (e) {
                        e.stopPropagation(),
                        //n.initScript(),
                        window.innerWidth < 768 &&
                                $('.plugin__translate-header').each((n, e) => {
                                    $(e).css('display') !== 'none' &&
                                        e.offsetTop < 400 &&
                                        $(e).find('.lang-select').css('max-height', e.offsetTop);
                                }),
                        $(this).siblings('.lang-select').slideToggle(),
                        $(document).trigger('dj.plugin.translate.change');
                    });
                $('.plugin_translate .lang-select-item')
                    .off('click')
                    .on('click', function (e) {
                        const r = $(this),
                            a = r.text(),
                            o = r.data('full-name');
                        $('.plugin_translate .lang-select-item').removeClass('lang-select-item__selected'),
                        $('.plugin_translate .lang-select-item').each((n, e) => {
                            $(e).text() === a && $(e).addClass('lang-select-item__selected');
                        });
                        try {
                            sessionStorage._language = o;
                        } catch (e) {
                            return;
                        }
                        {
                            {
                                /* $.setCookie("checkout_locale", o, {
                                path: "/"
                            }), */
                            }
                        }
                        //n.renderLabel(r.text()),
                        $('#google_translate_element select')
                            .children()
                            .each(function (n, e) {
                                if (r.data('short-hand') === $(this).attr('value'))
                                    return (
                                        ($(this).parent()[0].selectedIndex = n),
                                        $(this).parent()[0].dispatchEvent(new Event('change')),
                                        !1
                                    );
                            });
                    });
                $(document.body)
                    .not('.plugin_translate')
                    .on('click', () => {
                        $('.plugin_translate .lang-select').slideUp();
                    });
            },
        };
    };
    $('[data-section-id="header"]').header().init();
});

function initCurreny() {
    const currency_code = window.headerSetting.currencyRate.Value;
    const { macro } = window.headerSetting;
    try {
        $(() => {
            let _html =
                '<div class="shoplazza-currency d-flex align-items-center justify-content-between position-relative banner__color">';
            _html += '<span class="shoplazza-currency__label">';
            _html += `<img alt= ${currency_code} src=/publicshare/globalresource/images/currency/ico/${currency_code}.png ><span>${currency_code}</span> `;
            _html += '</span>';
            _html += '<i class="sep-font sep-font-angle-down-strong d-none d-md-block"></i>';
            _html += '<ul class="shoplazza-currency__list">';
            _html += '<li data-format="amount" data-position="left" data-value="USD" data-finance="1" data-symbol="$">';
            _html +=
                '<img alt="USD" class="lazyloaded" data-src="/publicshare/globalresource/images/currency/ico/USD.png" src="/publicshare/globalresource/images/currency/ico/USD.png">';
            _html += `<span>${macro.currency_usd}</span>`;
            _html += '</li>';
            _html +=
                '<li data-format="amount" data-position="left" data-value="EUR" data-finance="0.885815" data-symbol="€">';
            _html +=
                '<img alt="EUR" class="lazyloaded" data-src="/publicshare/globalresource/images/currency/ico/EUR.png" src="/publicshare/globalresource/images/currency/ico/EUR.png">';
            _html += `<span>${macro.currency_eur}</span>`;
            _html += '</li>';
            _html +=
                '<li data-format="amount" data-position="left" data-value="GBP" data-finance="0.754995" data-symbol="￡">';
            _html +=
                '<img alt="GBP" class="lazyloaded" data-src="/publicshare/globalresource/images/currency/ico/GBP.png" src="/publicshare/globalresource/images/currency/ico/GBP.png">';
            _html += `<span>${macro.currency_gbp}</span>`;
            _html += '</li>';
            _html +=
                '<li data-format="amount" data-position="left" data-value="CAD" data-finance="1.279775" data-symbol="Can.＄">';
            _html +=
                '<img alt="CAD" class="lazyloaded" data-src="/publicshare/globalresource/images/currency/ico/CAD.png" src="/publicshare/globalresource/images/currency/ico/CAD.png">';
            _html += `<span>${macro.currency_cad}</span>`;
            _html += '</li>';
            _html += '</ul>';
            _html += '</div>';
            $($('.multiply_currency')[0]).html(_html);
            let _html1 =
                '<div class="tw-flex tw-items-center tw-justify-between tw-px-3 tw-py-2 lg:tw-p-0 lg:tw-ml-6 tw-border tw-border-solid tw-border-light-border-color lg:tw-border-0 tw-group shoplazza-currency banner__color">';
            _html1 +=
                '<span class="tw-flex tw-items-center tw-rounded-sm tw-cursor-pointer lg:tw-mr-1 shoplazza-currency__label lg:tw-transition-opacity lg:tw-duration-300 lg:group-hover:tw-opacity-60">';
            _html1 += `<img alt= ${currency_code} src="/publicshare/globalresource/images/currency/ico/${currency_code}.png" class="tw-w-7 tw-h-5 tw-mr-3 lg:tw-hidden ls-is-cached" data-src="/publicshare/globalresource/images/currency/ico/${currency_code}.png">`;
            _html1 += `<span>${currency_code}</span>`;
            _html1 += '</span>';
            _html1 +=
                '<i class="tw-inline-flex tw-transform lg:group-hover:tw-rotate-180 lg:tw-transition-opacity lg:tw-duration-300 lg:group-hover:tw-opacity-60">';
            _html1 +=
                '<svg class="" width="12px" height="12px" viewBox="0 0 12 12"><polygon points="9.64644661 3.64644661 10.3535534 4.35355339 6 8.70710678 1.64644661 4.35355339 2.35355339 3.64644661 6 7.293" fill="currentColor"></polygon></svg>';
            _html1 += '</i>';
            _html1 +=
                '<div class="tw-invisible lg:group-hover:tw-visible tw-opacity-0 lg:group-hover:tw-opacity-100 tw-transition-opacity tw-ease-drop-down-in tw-duration-500 tw-w-full lg:tw-w-auto lg:tw-pt-4 tw-absolute tw-left-auto tw-right-0 tw-bottom-full lg:tw-bottom-auto lg:tw-top-full tw-z-popover shoplazza-currency__list">';
            _html1 +=
                '<ul class=" tw-hidden lg:group-hover:tw-block tw-py-5 tw-px-0 tw-m-0 tw-box-border lg:tw-min-w-70 tw-text-xs tw-font-normal tw-text-left tw-bg-bg-color tw-whitespace-nowrap tw-overflow-auto tw-cursor-pointer tw-list-none tw-select-none tw-shadow-3 tw-rounded-lg" style="max-height: 240px;">';
            _html1 +=
                '<li class="tw-flex tw-items-center tw-px-7.5 tw-py-2.5" data-format="amount" data-position="left" data-value="USD" data-finance="1" data-symbol="$">';
            _html1 +=
                '<img alt="USD" src="/publicshare/globalresource/images/currency/ico/USD.png" class="tw-min-w-6 tw-max-w-6 tw-max-h-4 tw-mr-3 ls-is-cached lazyloaded" data-src="/publicshare/globalresource/images/currency/ico/USD.png">';
            _html1 +=
                `<span class="hover:tw-opacity-40 tw-whitespace-pre-wrap tw-text-text-color tw-text-text-font-size type-text-font-family tw-leading-1.3 tw-normal-case">${window.headerSetting.macro.currency_usd}</span>`;
            _html1 += '</li>';
            _html1 +=
                '<li class="tw-flex tw-items-center tw-px-7.5 tw-py-2.5" data-format="amount" data-position="left" data-value="EUR" data-finance="0.90699" data-symbol="€">';
            _html1 +=
                '<img alt="EUR" src="/publicshare/globalresource/images/currency/ico/EUR.png" class="tw-min-w-6 tw-max-w-6 tw-max-h-4 tw-mr-3 ls-is-cached lazyloaded" data-src="/publicshare/globalresource/images/currency/ico/EUR.png">';
            _html1 +=
                `<span class="hover:tw-opacity-40 tw-whitespace-pre-wrap tw-text-text-color tw-text-text-font-size type-text-font-family tw-leading-1.3 tw-normal-case">${window.headerSetting.macro.currency_eur}</span>`;
            _html1 += '</li>';
            _html1 +=
                '<li class="tw-flex tw-items-center tw-px-7.5 tw-py-2.5" data-format="amount" data-position="left" data-value="GBP" data-finance="0.76005" data-symbol="￡">';
            _html1 +=
                '<img alt="GBP" src="/publicshare/globalresource/images/currency/ico/GBP.png" class="tw-min-w-6 tw-max-w-6 tw-max-h-4 tw-mr-3 ls-is-cached lazyloaded" data-src="/publicshare/globalresource/images/currency/ico/GBP.png">';
            _html1 +=
                `<span class="hover:tw-opacity-40 tw-whitespace-pre-wrap tw-text-text-color tw-text-text-font-size type-text-font-family tw-leading-1.3 tw-normal-case">${window.headerSetting.macro.currency_gbp}</span>`;
            _html1 += '</li>';
            _html1 +=
                '<li class="tw-flex tw-items-center tw-px-7.5 tw-py-2.5" data-format="amount" data-position="left" data-value="CAD" data-finance="1.268345" data-symbol="Can.＄">';
            _html1 +=
                '<img alt="CAD" src="/publicshare/globalresource/images/currency/ico/CAD.png" class="tw-min-w-6 tw-max-w-6 tw-max-h-4 tw-mr-3 ls-is-cached lazyloaded" data-src="/publicshare/globalresource/images/currency/ico/CAD.png">';
            _html1 +=
                `<span class="hover:tw-opacity-40 tw-whitespace-pre-wrap tw-text-text-color tw-text-text-font-size type-text-font-family tw-leading-1.3 tw-normal-case">${window.headerSetting.macro.currency_cad}</span>`;
            _html1 += '</li>';
            _html1 += '</ul>';
            _html1 += '</div>';
            _html1 += '</div>';
            $($('.multiply_currency')[1]).html(_html1);
            const localNewCurrency = window.headerSetting.currencyRate.Value;
            $('.shoplazza-currency').click(function (event) {
                if (window.innerWidth < window.breakpoint) {
                    $(this).toggleClass('shoplazza-currency__show');
                }
            });
            $('.shoplazza-currency__list li').click(function (e) {
                sendToServer(localNewCurrency, $(this).data('value'));
            });

            function sendToServer(Cur, newCur) {
                if (Cur != newCur) {
                    $.loading.show();
                    $.ajax({
                        headers: {
                            Accept: 'application/json; charset=utf-8',
                            'Content-Type': 'application/json',
                        },
                        'Content-Type': 'application/json',
                        type: 'POST',
                        url: '/cart/conversioncurrency',
                        data: JSON.stringify({ From: Cur, To: newCur }),
                        success(ret) {
                            $.loading.hide();
                            if (ret.no === 0) {
                                window.location.reload();
                            } else {
                                $.toast.show({
                                    content: ret.data || ret.error,
                                    type: 'warning',
                                });
                            }
                        },
                        error(ret) {
                            $.loading.hide();
                            $.toast.show({
                                content: res.data,
                                type: 'warning',
                            });
                        },
                    });
                }
            }
        });
    } catch (e) {}
}

$(() => {
    const { general_settings, bulletin } = window.headerSetting.data;
    const { globalConfig } = window.headerSetting;

    const { header_height } = general_settings;
    const { menu_height } = general_settings;

    let height;
    if (general_settings.layout === 'center-logo') {
        height = header_height + menu_height;
    }

    if (bulletin.announcement_on && bulletin.announcement_content !== '') {
        height = header_height + bulletin.announcement_min_height;
    }
    const sliderContentCss = `
        :root {
            --header-height: ${height}px;
            --mobile-header-height: ${general_settings.mobile_header_height}px;
        }
  `;

    addStylesToDocument(sliderContentCss);

    if (window.headerSetting.isMultiCurrency) {
        initCurreny();
    }
});
