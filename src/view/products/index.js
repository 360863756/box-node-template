import $ from 'jquery';
import "@/util/jqueryEx";
import Viewer from 'viewerjs';
import 'viewerjs/dist/viewer.css';
import '@/util/imgLazy';
import "@/assets/css/tailwind.css";
import { formatPrice, unescapeHTML, escapeHTML } from '@/util/util';
import "./index.css";

const { macroValue, siteSettings, pageConfig, product } = window;

const {
    page_detail_setting: pageDetailSetting,
    conventional_setting: conventionalSetting,
    general_settings: generalSettings,
} = pageConfig;

// 倒计时
$(() => {
    const SKU = product.SKUProperties.length ? product.SKUProperties[0].SKU : '';
    if (SKU.indexOf("MH") < 0) {
        $(".activities-div").remove();
        return;
    }
    const tt = getCookie('acttime');
    const date = new Date();
    const now = date.getTime();
    const mt = Math.floor(Math.random() * (50 - 61) + 61);
    const endDate = new Date(now + (mt * 60000));
    let end = endDate.getTime();
    if (tt == "") {
        document.cookie = `acttime=${  end}`;
    } else {
        end = parseInt(tt);
    }
    let lnum = getCookie('lnum');
    if (lnum == "") {
        lnum = Math.floor(Math.random() * (10 - 51) + 51);
        document.cookie = `lnum=${  lnum}`;
    }
    countTime();
    function countTime() {
        const _date = new Date();
        const _now = _date.getTime();
        let leftTime = end - _now;
        let h, m, s;
        if (leftTime >= 0) {
            h = parseInt(Math.floor(leftTime / 1000 / 60 / 60 % 24));
            m = parseInt(Math.floor(leftTime / 1000 / 60 % 60));
            s = parseInt(Math.floor(leftTime / 1000 % 60));
        } else {
            const ed = new Date(_now + 3600000);
            const et = ed.getTime();
            document.cookie = `acttime=${  et}`;
            end = et;
            leftTime = end - _now;
            h = parseInt(Math.floor(leftTime / 1000 / 60 / 60 % 24));
            m = parseInt(Math.floor(leftTime / 1000 / 60 % 60));
            s = parseInt(Math.floor(leftTime / 1000 % 60));
        }
        $(".time-out").html(`${h >= 10 ? h : `0${  h}`  }  :  ${  m >= 10 ? m : `0${  m}`  }  :  ${  s >= 10 ? s : `0${  s}`}`);
        setTimeout(() => {
            countTime();
        }, 1000);
    }
    function getCookie(name) {
        const strcookie = document.cookie;
        const arrcookie = strcookie.split("; ");
        for (let i = 0; i < arrcookie.length; i++) {
            const arr = arrcookie[i].split("=");
            if (arr[0] == name) {
                return arr[1];
            }
        }
        return "";
    }
});


$(() => {
    const $inventory = $(".product-info__marketing-inventory");
    if ($inventory.length && $inventory.data('random')) {
        const sd = parseInt(product.Sold);
        const _num = Math.floor(Math.random() * 5 + 5) + Math.ceil(Math.random() * 10) / 10;
        const per = Math.ceil(_num);
        const maxInventory = parseInt($inventory.attr("data-inventory-max"), 10);
        const minInventory = parseInt($inventory.attr("data-inventory-min"), 10);
        const productId = product.ID;
        let curInventory = { productId, value: parseInt(Math.random() * (maxInventory - minInventory)) + minInventory };
        try {
            const localValue = JSON.parse(localStorage.magic_inventory);
            if (localValue.productId == productId) {
                curInventory = localValue;
            }
        } catch (error) { }
        curInventory.value = Math.max(curInventory.value - 1, minInventory);
        $(".progress-source").css("width", `${100 - per  }%`);
        $(".percentage").html(`${per  }%`);
        $(".lose-num").html(curInventory.value);
        try {
            localStorage.magic_inventory = JSON.stringify(curInventory);
        } catch (error) { }
        $inventory.find("b").html(curInventory.value);
        let dd = Math.ceil(curInventory.value + (curInventory.value / (per / 100)));
        if (!curInventory.hasOwnProperty('sold')) {
            curInventory.sold = dd;
            try {
                localStorage.magic_inventory = JSON.stringify(curInventory);
            } catch (error) { }
        } else {
            dd = curInventory.sold;
        }
        $inventory.find("d").html(dd);
        const st = Math.round(Math.random() * 10 + 20) * 1000;
        siv(st);
        function siv(t) {
            var interval = setInterval(() => {
                clearInterval(interval);
                sm();
            }, t);
        }
        function sm() {
            if (curInventory.value <= 1) {
                curInventory.value = parseInt(Math.random() * (maxInventory - minInventory)) + minInventory;
            } else {
                curInventory.value -= 1;
            }
            $inventory.find("b").html(curInventory.value);
            dd += 1;
            $inventory.find("d").html(dd);
            curInventory.sold = dd;
            $(".lose-num").html(curInventory.value);
            const ss = Math.ceil((curInventory.value / (curInventory.value + dd)) * 100);
            $(".percentage").html(`${ss  }%`);
            $(".progress-source").css("width", `${100 - ss  }%`);
            try {
                localStorage.magic_inventory = JSON.stringify(curInventory);
            } catch (error) { }
            const st = Math.round(Math.random() * 10 + 20) * 1000;
            siv(st);
        }
    }
});

// 预览人数
$(() => {
    const $liveView = $(".product-info__marketing-live-view");
    if ($liveView.length) {
        const maxLiveView = parseInt($liveView.attr("data-live-view-max"), 10);
        const minLiveView = parseInt($liveView.attr("data-live-view-min"), 10);
        const liveViewInterval = parseInt($liveView.attr("data-live-view-interval"), 10);
        const intervalLiveView = function () {
            const value = parseInt(Math.random() * (maxLiveView - minLiveView)) + minLiveView;
            $liveView.find("b").html(value);
        };
        clearInterval($liveView.data("_interval"));
        $liveView.data("_interval", setInterval(intervalLiveView, liveViewInterval * 1000));
        intervalLiveView();
    }
});

// 交货时间
$(() => {
    const $delivery = $(".product-info__marketing-delivery-time");
    if ($delivery.length) {
        const max = $delivery.attr("data-delivery-max");
        const min = $delivery.attr("data-delivery-min");
        if ($delivery.is(".product-info__marketing-delivery-time_date")) {
            const maxdate = new Date((new Date()).getTime() + (max * 86400000));
            const mindate = new Date((new Date()).getTime() + (min * 86400000));
            const formatter = new Intl.DateTimeFormat('en', { month: 'short', day: "2-digit" });
            $delivery.find("b").eq(0).html(formatter.format(mindate));
            $delivery.find("b").eq(1).html(formatter.format(maxdate));
        } else {
            $delivery.find("b").eq(0).html(min);
            $delivery.find("b").eq(1).html(max);
        }
    }
});

// 促销类型
$(() => {
    const arr = new Array(product.PromoteConditions)[0];
    if (arr) {
        if (product.PromoteType === "discount") {
            for (var i = 0; i < arr.length; i++) {
                var $inventory = $($(".conditions")[i]);
                $inventory.find("b").eq(0).html(arr[i].Count);
                $inventory.find("b").eq(1).html(arr[i].Value);
            }
        } else {
            for (var i = 0; i < arr.length; i++) {
                var $inventory = $($(".conditions")[i]);
                $inventory.find("b").eq(0).html(arr[i].Count);
                const _html = `<span class="symbol-price" data-price="${  arr[i].Value  }">${  formatPrice(window.siteSettings.currencyRate, arr[i].Value)  }</span>`;
                $inventory.find("b").eq(1).html(_html);
            }
        }
    }
});



$(() => {
    const _openBtn = $(".plugin_modals__list-icon.dis");
    const _product_detail_rebate_list = $("#discount_detail_list");
    const _discount_detail_list_modals = $("#discount_detail_list_modals");
    const product_discount_list = window.siteSettings.globalSave;
    const discount_type = product_discount_list.Type;
    const discount_Steps = product_discount_list.Steps;
    if (!product_discount_list.Steps || discount_type == 0) {
        $(".product_discount_list").hide();
        $(".product_discount_list").attr("style", "position: relative; display: none !important;");
    }
    if (discount_Steps && discount_Steps.length > 0 && discount_type !== 0) {
        let {length} = discount_Steps;
        if (length > 3) {
            _openBtn.show();
            length = 3;
        } else {
            _openBtn.hide();
        }
        if (discount_type == 1) {
            for (var i = 0; i < discount_Steps.length; i++) {
                var el = discount_Steps[i];
                var TotalAmount = formatPrice(window.siteSettings.currencyRate, el.TotalAmount);
                var Discount = Number(String(el.Discount).substring(0, 6));
                const newDiscount = 100 - Number((String(((1 * 10 - Discount * 10) / 10) * 100).substring(0, 2)));
                var _li = $(window.macroValue.global_save_html);
                _li.find("c").eq(0).html(TotalAmount);
                _li.find("c").eq(1).html(newDiscount);
                _discount_detail_list_modals.append(_li.clone());
                if (i < length) {
                    _product_detail_rebate_list.append(_li.clone());
                }
            }
        } else if (discount_type == 2) {
            for (var i = 0; i < discount_Steps.length; i++) {
                var el = discount_Steps[i];
                var {TotalCount} = el;
                var Discount = (el.Discount) * 100;
                var _li = $(window.macroValue.global_discount_html);
                _li.find("c").eq(0).html(TotalCount);
                _li.find("c").eq(1).html(Discount);
                _discount_detail_list_modals.append(_li.clone());
                if (i < length) {
                    _product_detail_rebate_list.append(_li.clone());
                }
            }
        } else if (discount_type == 3) {
            for (var i = 0; i < discount_Steps.length; i++) {
                var el = discount_Steps[i];
                var {TotalCount} = el;
                var Discount = (el.Discount) * 100;
                var TotalAmount = formatPrice(window.siteSettings.currencyRate, el.TotalAmount);
                var _li = $(window.macroValue.global_save_discount_html);
                _li.find("c").eq(0).html(TotalCount);
                _li.find("c").eq(1).html(TotalAmount);
                _li.find("c").eq(2).html(Discount);
                _discount_detail_list_modals.append(_li.clone());
                if (i < length) {
                    _product_detail_rebate_list.append(_li.clone());
                }
            }
        }
    }
});


$(() => {
    const $added = $(".product-info__marketing-added-to-cart");
    if ($added.length) {
        const maxAdded = parseInt($added.attr("data-added-to-cart-max"), 10);
        const minAdded = parseInt($added.attr("data-added-to-cart-min"), 10);
        const addedInterval = parseInt($added.attr("data-added-to-cart-interval"), 10);
        const intervalAdded = function () {
            const value = parseInt(Math.random() * (maxAdded - minAdded)) + minAdded;
            $added.find("b").html(value);
        };
        clearInterval($added.data("_interval"));
        $added.data("_interval", setInterval(intervalAdded, addedInterval * 1000));
        intervalAdded();
    }
});


$(() => {
    function addNewStyle(newStyle) {
        let styleElement = document.getElementById('styles_js');

        if (!styleElement) {
            styleElement = document.createElement('style');
            styleElement.type = 'text/css';
            styleElement.id = 'styles_js';
            document.getElementsByTagName('head')[0].appendChild(styleElement);
        }

        styleElement.appendChild(document.createTextNode(newStyle));
    }

    addNewStyle(`:root {
            --mainTitleText: ${pageDetailSetting.description_title_color || '#98572c'};
            --mainColor-level-1: ${pageDetailSetting.color_style['--mainColor-level-1']};
            --mainColor-level-2: ${pageDetailSetting.color_style['--mainColor-level-2']};
            --mainColor-level-3: ${pageDetailSetting.color_style['--mainColor-level-3']};
            --mainTextColor:  ${pageDetailSetting.description_text_color};
            --mainButtonColor-1:  ${pageDetailSetting.description_button_color};
            --mainButtonColor-2:  ${pageDetailSetting.description_button_color}DB;}`
    );
    window.startTime = new Date().getTime();

    $(function () {
        window.onbeforeunload = function (e) {
            $(document.body).trigger("event.track", { type: 132 });
            
        };
        if (navigator.cookieEnabled == false) {
            let _uid = "";
            _uid = getQueryVariable("uid");
            _uid = _uid == false ? "" : _uid;
            $.get("/api/uid", (res) => {
                const uid = res.data;
                const url = window.location.href;
                let _url = "";
                if (_uid == "") {
                    _url = `${url  }&uid=${  uid}`;
                    window.history.pushState(null, null, _url);
                }
                $(document.body).trigger("event.track", { type: 1 });
            });
        } else {
            $(document.body).trigger("event.track", { type: 1 });
        }
        if (window.performance.navigation.type == 2) {
            window.location.reload();
        }
        if (conventionalSetting.secure_payment_icon) {
            $(".secure_payment_img").on("load", () => {
                const imgSrc = $(".secure_payment_img").attr("src");
                getImageWidth(imgSrc, (w, h) => {
                    const pd = (h / w) * 100;
                    $(".secure_payment_icon").css("padding-bottom", `${pd  }%`);
                });
            });
        }
        const allVariant = productObj.VariationRows;
        const pixelInit = false;
        const shop_host = window.location.host;
        const domainInfo = {};
        let PRODUCT_PURCHASE_UNITS;
        let ORDER_ID;
        let PRODUCT_PAYMENT_TOTAL;
        let DOMAIN;
        let DOMAIN_ID;
        let PRODUCT_INFO;
        let QUIK_ORDER_INFO;

        let selectedVariantId = "";
        const selectedVariant = null;
        const productID = product.ID;
        let VariationAttributes = productObj.Variations;
        VariationAttributes = Array.isArray(VariationAttributes) ? VariationAttributes.sort(sortByID) : [];
        let VariationAttributeValues = [];
        if (product.VariationAttributeValues && product.VariationAttributeValues.length > 0) {
            VariationAttributeValues = product.VariationAttributeValues;
            selectedVariantId = product.VaritionID;
            $(`#selected_variant_id_${  product.ID}`).val(selectedVariantId);
        }
        const pimgs = product.Images;
        const images = [];
        const img = product.MainImage.length > 0 ? product.MainImage[0].Url : pimgs[0].Url;
        let initialSlide = 0;
        for (var i = 0; i < pimgs.length; i++) {
            images.push(pimgs[i]);
            if (pimgs[i].Url == img) {
                initialSlide = i;
            }
        }
        $(".product-image__thumbs-item").removeClass("slick-current");
        $($(".product-image__thumbs-item")[initialSlide]).addClass("slick-current");
        let view_thumb_size = 8;
        let start_idx = 0;
        var _html = '';
        if (images.length > 0) {
            let sliderH = 0;
            for (var i = 0; i < images.length; i++) {
                const ratio = 520 / 520;
                if (ratio > sliderH) {
                    sliderH = ratio;
                }
            }
            let slidesToShow = 1;
            let mr = 0;
            const slide_show = generalSettings.mobile_gallery_layout;
            var {gallery_layout} = generalSettings;
            if (slide_show == "slide_show") {
                slidesToShow = 1.1;
                mr = 8;
            }
            if (gallery_layout == "slide_show_left") {
                view_thumb_size = 5;
            }
            const view_last_idx = view_thumb_size - 1;
            const last_idx = view_thumb_size - 1;
            if (images.length < view_thumb_size) {
                start_idx = 0;
            } else if (initialSlide < view_last_idx) {
                start_idx = images.length - view_thumb_size;
            } else {
                start_idx = initialSlide + 1 - view_thumb_size;
            }
            const end_idx = start_idx * images.length;
            let qty = images.length;
            let times = 1;
            if (qty < 6 && qty > 1) {
                times = Math.ceil(6 / qty);
                qty *= times;
            }
            const angle = 360 / qty;
            const slidesToShowPC = 1;
            _html = `<div class="tw-overflow-hidden tw-relative slides slides-${product.ID}" data-slides-id="${product.ID}" data-slides-active="${initialSlide}" data-slides-qty="${qty}" data-slides-images-qty="${images.length}" data-slides-angle="${angle}">`;
            _html += '<div class="tw-absolute tw-h-full slides-content" style="transform: rotateY(-0deg)">';
            for (var i = 0; i < times; i++) {
                for (var k = 0; k < images.length; k++) {
                    var image = images[k];
                    var index = (i - 1) * images.length + k;
                    _html += `<div class="tw-absolute tw-w-full tw-h-full tw-overflow-hidden tw-bg-bg-color slides-item slides-item-${  index  } ${  index == initialSlide ? 'slides-active' : ''  }" data-index="${  k  }" data-real-index="${  index  }">`;
                    const is_odd = k % 2;
                    let _css = "";
                    let _css1 = "";
                    if (slide_show == "slide_show" && images.length > 1) {
                        _css = 'tw-mr-2 lg:tw-mr-0';
                    }
                    if (gallery_layout == "grid" && images.length > 1) {
                        _css1 = 'tw-box-border';
                        if (is_odd == 0) {
                            _css1 += ' lg:tw-pr-2.5 ';
                        } else {
                            _css1 += ' lg:tw-pl-2.5 ';
                        }
                    }
                    let img_src = '';
                    if (k > 0) {
                        img_src = ` src="${  image.Url  }"`;
                    } else {
                        img_src = ` src="${  image.Url  }"`;
                    }
                    _html += `<div class="product-info__slide tw-outline-none ${  _css  } ${  _css1  }" data-grid-item-idx="${  k  }">`;
                    _html += '<div class="tw-outline-none tw-cursor-pointer">';
                    _html += `<div style="padding-bottom:100%;" class="tw-relative slider-zoom " data-zoom-idx="${  k  }">`;
                    _html += `<img ${  img_src  } class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full ${(gallery_layout === 'round') && 'tw-rounded-none lg:tw-rounded-lg'} loading_bg product-image__swiper_img imglazy ${  k == 0 ? 'lazy-lazyload' : ""  }" data-track="zoom_in"/>`;
                    _html += '</div>';
                    _html += '</div>';
                    _html += '</div>';
                    _html += '</div>';
                }
            }
            _html += '</div>';
            _html += `<div class="left-arrow slides-${  product.ID  }-arrow tw-shadow-3 tw-absolute tw-rounded-full tw-inset-0 tw-right-auto tw-top-1/2 tw--mt-6 tw-ml-7 tw-text-btn-bg-color tw-no-underline tw-h-12 tw-w-12 tw-justify-center tw-items-center tw-flex lg:tw-hidden  lg:group-hover:tw-flex" data-direction="prev"><svg class=" tw-fill-current"  width="20px" height="20px" viewBox="0 0 20 20"><polygon points="13.5050253 1.50502525 14.4949747 2.49497475 6.989 10 14.4949747 17.5050253 13.5050253 18.4949747 5.01005051 10" fill="currentColor"></polygon></svg></div>`;
            _html += `<div class="right-arrow slides-${  product.ID  }-arrow tw-shadow-3 tw-absolute tw-rounded-full tw-inset-0 tw-left-auto tw-top-1/2 tw--mt-6 tw-mr-7 tw-text-btn-bg-color tw-no-underline tw-h-12 tw-w-12 tw-justify-center tw-items-center tw-flex lg:tw-hidden  lg:group-hover:tw-flex" data-direction="next"><svg class=" tw-transform tw-rotate-180 tw-fill-current"  width="20px" height="20px" viewBox="0 0 20 20" style="transform:rotate(180deg);"><polygon points="13.5050253 1.50502525 14.4949747 2.49497475 6.989 10 14.4949747 17.5050253 13.5050253 18.4949747 5.01005051 10" fill="currentColor"></polygon></svg></div>`;
            _html += '</div>';
            _html += '<style>';
            _html += '.slides{cursor:pointer; cursor:-webkit-grab;}';
            _html += '.slides:active {cursor:-webkit-grabbing;}';
            _html += '.slides-swiping a, .slides-swiping img{pointer-events: none;}';
            _html += '.slides-dot{width:10px; height:10px; background-color:rgba(0, 0, 0, 0.2);}';
            _html += '.slides-dot-active{width:12px; height:12px; background-color:#f5f5f5;}';
            _html += '.slides-content{transform-style: preserve-3d;}';
            _html += `.slides-${product.ID} .slides-content{ width: ${100 / slidesToShow}%;}`;
            if (slidesToShow != slidesToShowPC) {
                _html += `@media (min-width: ${window.breakpoint}px){`;
                _html += `.slides-${product.ID} .slides-content{`;
                _html += `width: ${  100 / slidesToShowPC  }%;`;
                _html += '}';
                _html += '}';
            }
            const PI = 3.141592653589793;
            const tan = PI / qty;
            const translateZ = `${50 / slidesToShow / tan  }vw`;
            const translateZ_pc = `${50 / slidesToShowPC / tan  }vw`;
            for (var i = 0; i < times; i++) {
                for (var k = 0; k < images.length; k++) {
                    var image = images[k];
                    var index = (i - 1) * images.length + k;
                    const rotateY = `${angle * index  }deg`;
                    _html += `.slides-${product.ID} .slides-item-' + index + '{transform: rotateY(' + rotateY + ') translateZ(' + translateZ + ');}`;
                    if (translateZ != translateZ_pc) {
                        _html += `@media (min-width: ${globalConfig.breakpoint}px){`;
                        _html += `.slides-${product.ID} .slides-item-${  index  }{`;
                        _html += `transform: rotateY(${  rotateY  }) translateZ(${  translateZ_pc  });`;
                        _html += '}';
                        _html += '}';
                    }
                }
            }
            _html += '</style>';
            _html += '<style>';
            _html += `.slides-${product.ID}{ padding-bottom: 100%;}`;
            _html += `@media (min-width: ${window.breakpoint}px){`;
            if (gallery_layout == "grid") {
                _html += `.slides-${product.ID}{padding-bottom:0;}`;
                _html += `.slides-${product.ID} .slides-content{position: unset;display: flex;flex-wrap: wrap;transform:none !important}`;
                _html += `.slides-${product.ID} .slides-item{display: none; position: unset;transform: none;width: 50%;margin-bottom: 20px;}`;
                for (var k = 0; k < images.length; k++) {
                    _html += `.slides-${product.ID} .slides-item-' + k + '{display:block;transform:none !important}`;
                }
            } else {
                _html += `.slides-${product.ID}{padding-bottom: 100%;}`;
                _html += `.slides-${product.ID} .slides-content{position: absolute;}`;
                _html += `.slides-${product.ID} .slides-item{display:block; position: absolute;width:100%;margin-bottom:0;}`;
            }
            _html += '}';
            _html += '</style>';
        } else {
            _html = '<img src="/publicshare/img/20210917081422-6668/1e6f85988d86fcd8bf0debdec2d41eda.png" class="tw-block" />';
        }
        $(".main-img").html(_html);
        $(".imgs-total").html(`${initialSlide + 1  } / ${  images.length}`);
        let selectedOptValue = "";
        var _html = '';
        let _value = "";
        for (var i = 0; i < VariationAttributes.length; i++) {
            const opt = VariationAttributes[i];
            const optIdx = `option${  i}`;
            for (var k = 0; k < product.VariationAttributeValues.length; k++) {
                if (opt.AttributeID == product.VariationAttributeValues[k].VariationAttributeID) {
                    selectedOptValue = product.VariationAttributeValues[k].Value;
                }
            }
            const variantDisabledArray = "";
            _html += '<div class="tw-mt-5 product-info__variants_items">';
            _html += `<div class="tw-text-sm tw-uppercase tw-text-title-color type-heading-font-family product-info__variants_title">${  opt.Name  }</div>`;
            _html += '<div class="tw-flex tw-flex-wrap tw--mr-2.5 product-info__variants_value-wrapper">';
            for (var k = 0; k < opt.Values.length; k++) {
                const ischeck = unescapeHTML(opt.Values[k].Value) == selectedOptValue ? " checked " : "";
                if (opt.Values[k].Value == selectedOptValue && i == 0) {
                    _value = opt.Values[k].Value;
                }
                const pinfo = opt.Values[k].Product;
                opt.Values[k].Value = escapeHTML(opt.Values[k].Value);
                if (opt.DisplayType && opt.DisplayType == "image") {
                    _html += '<span class="tw-relative tw-mt-4 tw-mr-3 tw-flex tw-items-center tw-break-words tw-min-w-10 tw-text-sm btn product-info__variants_value variants-img">';
                    _html += `<input type="radio" class="tw-hidden product-info__variants_radio" name="${  opt.AttributeID  }" data-index="${  i  }" id="${  optIdx  }-${  k  }-${  productID  }" ${  ischeck  } data-uniqueid="${  pinfo ? pinfo.UniqueID : ''  }" value="${  opt.Values[k].Value  }" ${  pinfo ? "" : "disabled"  } />`;
                    _html += `<label for="${  optIdx  }-${  k  }-${  productID  }" data-variants-value="${  opt.Values[k].Value  }" class="tw-min-w-13 tw-text-center  tw-box-border tw-border tw-border-solid tw-border-light-border-color ${globalConfig.general_style == "round" && "tw-rounded"} product-info__label options_label" data-options-order="${  k  }" data-click="select" data-track="switch_variants">`;
                    _html += `<div class="image-header"><img src="${  opt.Values[k].Image  }"></div>`;
                    _html += `<div class="product-info__variants_label"><span>${  opt.Values[k].Value  }</span></div>`;
                } else {
                    _html += '<span class="tw-relative tw-mt-4 tw-mr-3 tw-flex tw-items-center tw-break-words tw-min-w-10 tw-text-sm btn product-info__variants_value">';
                    _html += `<input type="radio" class="tw-hidden product-info__variants_radio" name="${  opt.AttributeID  }" data-index="${  i  }" id="${  optIdx  }-${  k  }-${  productID  }" ${  ischeck  } data-uniqueid="${  pinfo ? pinfo.UniqueID : ''  }" value="${  opt.Values[k].Value  }" ${  pinfo ? "" : "disabled"  } />`;
                    _html += `<label for="${  optIdx  }-${  k  }-${  productID  }" data-variants-value="${  opt.Values[k].Value  }" class="tw-px-4 tw-py-2 tw-min-w-13 tw-text-center  tw-box-border tw-border tw-border-solid tw-border-light-border-color ${globalConfig.general_style == "round" && "tw-rounded"} product-info__label options_label" data-options-order="${  k  }" data-click="select" data-track="switch_variants">`;
                    _html += opt.Values[k].Value;
                }
                _html += '</label>';
                _html += ' </span>';
            }
            _html += '</div>';
            _html += '</div>';
        }
        $(".product-info__variants").html(_html);
        const val = $(this).val();
        setTimeout(() => {
            getVariation(0, _value);
        }, 200);
        addListener();
        if (images.length) {
            const {mobile_gallery_layout} = generalSettings;
            var {gallery_layout} = generalSettings;
            const size = images.length;
            const $container = $(`#product_detail_${  productID}`);
            const $slider = $(`.slides-${product.ID}`);
            var w = $(window).width();
            const $thumbs = $container.find('.product-image__thumbs');
            const loadNextImg = function () {
                if (w <= breakpoint && mobile_gallery_layout == "slide_show") {
                    $slider.find('.slides-active').next().find('.lazy-lazyload').removeClass("lazy-lazyload").addClass("lazyload");
                }
            };

            $(window).off("resize.slider slider_refresh.slider").on("resize.slider slider_refresh.slider", $.debounce(() => {
                w = $(window).width();
                if (w != $slider.data("_slider_width")) {
                    w > breakpoint && gallery_layout == "grid"
                        ? $slider.find('.lazy-lazyload').removeClass("lazy-lazyload").addClass("lazyload")
                        : $slider.slides();
                    $slider.data("_slider_width", w);
                    loadNextImg();
                    const $properties = $container.find(".properties");
                    const $image = $container.find(".product-image");
                    const $content = $container.find(".properties-content");
                    $content.length && $content.css({
                        "position": (w > breakpoint && $content.height() < $image.height() && gallery_layout == "grid") ? "sticky" : "",
                        "top": "20px"
                    });
                }
            }, 200)).trigger("slider_refresh.slider");
            $slider.on('afterChange', loadNextImg);
            $slider.on('beforeChange', (event, data) => {
                $('body').trigger('track', { eventName: 'switch_images' });
                const {currentSlide} = data;
                const {nextSlide} = data;
                const nextIndex = nextSlide.index;
                const currentIndex = currentSlide.index;
                $thumbs.attr("data-cur-idx", nextIndex);
                $container.find(".product-image__swiper_bullets").html(`${nextIndex + 1  } / ${  size}`);
                const curStartIdx = parseInt($thumbs.attr("data-start-idx"), 10);
                $thumbs.find(".slick-slide").removeClass("slick-current").eq(nextIndex).addClass("slick-current");
                if (nextIndex >= (curStartIdx + 1) && nextIndex < (curStartIdx + view_thumb_size - 1)) return;
                const startIdx = (function (size, view_size, init_idx, old_idx) {
                    if (size < view_size) return 0;
                    if (old_idx == 0) {
                        if (init_idx < view_size - 1) {
                            return 0;
                        } if (init_idx == size - 1) {
                            return size - view_size;
                        } 
                        return init_idx + 2 - view_size;
                        
                    } 
                    if (init_idx == 0) {
                        return 0;
                    } if (init_idx > size - view_size) {
                        return size - view_size;
                    } 
                    return init_idx - 1;
                        
                    
                })(size, view_thumb_size, nextIndex, nextIndex < currentIndex ? 1 : 0);
                $thumbs.find(".slick-slide").each((i, item) => {
                    $(item).filter(":not(:hidden)").find(".lazy-lazyload").removeClass("lazy-lazyload").addClass("lazyload");
                });
                $thumbs.attr("data-start-idx", startIdx);
            });
            $thumbs.on("click", ".slick-slide", (e) => {
                const idx = parseInt($(e.currentTarget).attr("data-thumb-idx"), 10);
                $slider.trigger('slidesGoTo', { i: idx });
            });
        }
        function addListener() {
            $(".product-info__variants_radio").change(function (e) {
                const index = parseInt($(this).attr("data-index"));
                const val = $(this).val();
                getVariation(index, val);
            });
        }
        function getVariation(sindex, sval) {
            getQuickPay();
            const VariationAttrs = VariationAttributes.sort(sortByID);
            const _option = {};
            const _options = [];
            for (var i = 0; i < VariationAttrs.length; i++) {
                _option[VariationAttrs[i].AttributeID] = $(`input:radio[name="${  VariationAttrs[i].AttributeID  }"]:checked`).val();
                _options.push($(`input:radio[name="${  VariationAttrs[i].AttributeID  }"]:checked`).val());
            }

            const arr = allVariant;
            if (!Array.isArray(arr) || arr.length <= 0) return;
            let info = null;
            const garr = [];
            const sarr = [];
            for (var i = 0; i < arr.length; i++) {
                const ac = arr[i].VariationAttributeValues.sort(sortByID);
                const str = [];
                let is_this = true;
                for (var k = 0; k < ac.length; k++) {
                    str.push(ac[k].Value);
                    if (ac[k].Value != _option[ac[k].VariationAttributeID]) {
                        is_this = false;
                    }
                }
                garr.push(str);
                if (is_this) {
                    info = arr[i];
                }
            }
            for (var i = 0; i < garr.length; i++) {
                if (sindex == 0) {
                    if (garr[i][sindex] == sval) {
                        var a = sindex == 0 ? 1 : sindex;
                        for (var k = 0; k < a; k++) {
                            if (garr[i][k] == _options[k]) {
                                sarr.push(garr[i]);
                            }
                        }
                    }
                } else if (sindex == 1) {
                    const _sval = $("input[data-index=0]:checked").val();
                    if (garr[i][0] == _sval) {
                        var a = sindex;
                        for (var k = 0; k < a; k++) {
                            if (garr[i][k] == _options[k]) {
                                sarr.push(garr[i]);
                            }
                        }
                    }
                }
            }
            if (info == null) {
                $(`:radio[name='${  VariationAttrs[sindex + 1].AttributeID  }'][value='${  sarr[0][sindex + 1]  }']`).prop("checked", "checked");
                const s1 = sarr[0];
                const s2 = _options;
                for (var k = 0; k < s1.length; k++) {
                    if (s1[k] != s2[k]) {
                        $(`:radio[name='${  VariationAttrs[k].AttributeID  }'][value='${  s2[k]  }']`).prop("disabled", "disabled");
                    }
                }
                for (var i = 0; i < arr.length; i++) {
                    const s3 = arr[i].VariationAttributeValues.sort(sortByID);
                    var bo = true;
                    for (var k = 0; k < s3.length; k++) {
                        if (s3[k].Value != s1[k]) {
                            bo = false;
                        }
                    }
                    if (bo) {
                        info = arr[i];
                    }
                }
            }
            const img = info.MainImage[0].Url;
            const imgs = info.Images;
            let img_index = 0;
            for (var i = 0; i < imgs.length; i++) {
                if (imgs[i].Url == img) {
                    img_index = i;
                    break;
                }
            }
            $(".product-info__header_price").html(formatPrice(window.siteSettings.currencyRate, info.Price));
            $(".product-info__add-to-cart").attr("data-id", info.ID);
            $(".product-info__add-to-cart").attr("data-uniqueid", info.UniqueID);
            $(".product-info__add-to-cart").attr("data-sku", info.SKUProperties[0].SKU);
            $(".product-info__add-to-cart").attr("data-price", info.Price);
            $(".product-info__buy-now").attr("data-id", info.ID);
            $(".product-info__buy-now").attr("data-uniqueid", info.UniqueID);
            $(".product-detail").attr("id", `product_detail_${  info.ID}`);
            $(".product-detail").attr("data-track-id", info.ID);
            $(".product-detail").attr("data-uniqueid", info.UniqueID);
            $("input[name='product_id']").val(info.ID);
            $("input[name='quantity']").attr("id", `product_quantity_${  info.ID}`);
            $("input[name='quantity']").val(1);
            $(".product-info__qty_decr").attr("disabled");
            $(".save-percent").html(`- ${  info.SavePercent}`);
            if (globalConfig.product_label_discount_on) {

            }
            $(".product-info__header_compare-at-price").html(formatPrice(window.siteSettings.currencyRate, info.OriginalPrice));
            if (info.OriginalPrice > info.Price) {
                $(".product-info__header_compare-at-price").removeClass('tw-hidden');
                $(".product-info__off").removeClass('tw-hidden');
            } else {
                $(".product-info__header_compare-at-price").addClass('tw-hidden');
                $(".product-info__off").addClass('tw-hidden');
            }

            if (globalConfig.product_label_discount_format === "amount") {
                $(".save-price").html(formatPrice(window.siteSettings.currencyRate, info.SavePrice));
            } else if (globalConfig.product_label_discount_format === "percentage") {
                $(".save-percent").html(info.SavePercent);
            }
            $(`.slides-${product.ID}`).trigger('slidesGoTo', { i: img_index });
            let selectedOptValue = "";
            let _html = '';
            for (var i = 0; i < VariationAttrs.length; i++) {
                const opt = VariationAttrs[i];
                const optIdx = `option${  i}`;
                for (var k = 0; k < info.VariationAttributeValues.length; k++) {
                    if (opt.AttributeID == info.VariationAttributeValues[k].VariationAttributeID) {
                        selectedOptValue = info.VariationAttributeValues[k].Value;
                    }
                }
                { {/* 色卡支持，后续添加代码 */ } }
                const variantDisabledArray = "";
                _html += '<div class="tw-mt-5 product-info__variants_items">';
                _html += `<div class="tw-text-sm tw-uppercase tw-text-title-color type-heading-font-family product-info__variants_title">${  opt.Name  }</div>`;
                _html += '<div class="tw-flex tw-flex-wrap tw--mr-2.5 product-info__variants_value-wrapper">';
                for (var k = 0; k < opt.Values.length; k++) {
                    var bo = false;
                    if (sindex == 0 && i > sindex) {
                        for (var t = 0; t < sarr.length; t++) {
                            if (sarr[t][i] == opt.Values[k].Value) {
                                bo = true;
                            }
                        }
                    } else if (sindex == 1 && i >= sindex) {
                        for (var t = 0; t < sarr.length; t++) {
                            if (sarr[t][i] == opt.Values[k].Value) {
                                bo = true;
                            }
                        }
                    } else {
                        bo = true;
                    }
                    const ischeck = unescapeHTML(opt.Values[k].Value) == selectedOptValue ? " checked " : "";

                    opt.Values[k].Value = escapeHTML(opt.Values[k].Value);
                    if (opt.DisplayType && opt.DisplayType == "image") {
                        _html += '<span class="tw-relative tw-mt-4 tw-mr-3 tw-flex tw-items-center tw-break-words tw-min-w-10 tw-text-sm btn product-info__variants_value variants-img">';
                        _html += `<input type="radio" class="tw-hidden product-info__variants_radio" ${  bo == false ? "disabled" : ""  } name="${  opt.AttributeID  }" data-index="${  i  }" id="${  optIdx  }-${  k  }-${  productID  }" ${  ischeck  } data-uniqueid="${  opt.Values[k]?.Product?.UniqueID  }" value="${  opt.Values[k].Value  }" />`;
                        _html += `<label for="${  optIdx  }-${  k  }-${  productID  }" data-variants-value="${  opt.Values[k].Value  }" class="tw-min-w-13 tw-text-center  tw-box-border tw-border tw-border-solid tw-border-light-border-color ${globalConfig.general_style == "round" && "tw-rounded"} product-info__label options_label" data-options-order="${  k  }" data-click="select" data-track="switch_variants">`;
                        _html += `<div class="image-header"><img src="${  opt.Values[k].Image  }"></div>`;
                        _html += `<div class="product-info__variants_label"><span>${  opt.Values[k].Value  }</span></div>`;
                    } else {
                        _html += '<span class="tw-relative tw-mt-4 tw-mr-3 tw-flex tw-items-center tw-break-words tw-min-w-10 tw-text-sm btn product-info__variants_value">';
                        _html += `<input type="radio" class="tw-hidden product-info__variants_radio" ${  bo == false ? "disabled" : ""  } name="${  opt.AttributeID  }" data-index="${  i  }" id="${  optIdx  }-${  k  }-${  productID  }" ${  ischeck  } data-uniqueid="${  opt.Values[k]?.Product?.UniqueID  }" value="${  opt.Values[k].Value  }" />`;
                        _html += `<label for="${  optIdx  }-${  k  }-${  productID  }" data-variants-value="${  opt.Values[k].Value  }" class="tw-px-4 tw-py-2 tw-min-w-13 tw-text-center  tw-box-border tw-border tw-border-solid tw-border-light-border-color ${globalConfig.general_style == "round" && "tw-rounded"} product-info__label options_label" data-options-order="${  k  }" data-click="select" data-track="switch_variants">`;
                        _html += opt.Values[k].Value;
                    }
                    _html += '</label>';
                    _html += ' </span>';
                }
                _html += '</div>';
                _html += '</div>';
            }
            $(".product-info__variants").html(_html);
            addListener();
        }
        function sortByID(s, t) {
            const a = s.VariationAttributeID;
            const b = t.VariationAttributeID;
            if (a < b) return -1;
            if (a > b) return 1;
        }
        function IsPC() {
            if ((navigator.userAgent.match(/(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i))) {
                return false;
            } 
            return true;
            
        }
        let quickpayTimer = null;
        function objectToBase64(obj) {
            const jsonStr = JSON.stringify(obj);
            return btoa(unescape(encodeURIComponent(jsonStr)));
        }
        window.paypalOrderID = "";
        function getQuickPay(jump) {
            if (globalConfig.quickpay_enable) {
                return;
            }
            if (quickpayTimer) clearTimeout(quickpayTimer);
            quickpayTimer = setTimeout(() => {
                $(".quickpay-box").addClass("loading");
                $.ajax({
                    headers: {
                        Accept: "application/json; charset=utf-8",
                        "Content-Type": "application/json"
                    },
                    type: 'POST',
                    url: `/api/quickpay?unique_id=${  Number($(".product-info__buy-now").attr("data-uniqueid"))  }&quantity=${  $("input[name='quantity']").val()  }&style=${  objectToBase64({ isBOX: true })}`,
                    success (res) {
                        var res = JSON.parse(res);
                        if (res.no == 0) {
                            window.paypalOrderID = res.data.order.OrderID;
                            $(".iframe-box").css("display", "flex");
                            $("#payFrame").hide();
                            if ($("#payFrame")[0]) {
                                $("#payFrame")[0]?.contentWindow.location.replace(window.atob(res.data.code));
                                $("#payFrame")[0].onload = function () {
                                    $("#payFrame").css("display", "block");
                                    $(".quickpay-box").removeClass("loading");
                                    $(".iframe-box").hide();
                                };
                            }
                        } else {
                            $(".quickpay-box").hide();
                        }
                    },
                    error: function error(xhr) {
                        $(".quickpay-box").hide();
                    }
                });
            }, 500);
        }

        $('.product-info__qty_btn').click(function (e) {
            const type = $(this).attr("data-click");
            let num = parseInt($("input[name='quantity']").val());
            if (type == "increase") {
                num += 1;
                $("input[name='quantity']").val(num);
                $(".product-info__qty_decr").removeAttr("disabled");
            } else {
                num -= 1;
                num = num <= 0 ? 1 : num;
                $("input[name='quantity']").val(num);
                if (num <= 1) {
                    $(".product-info__qty_decr").attr("disabled", "disabled");
                }
            }

            if ($(".quickpay-box").css("display") !== "none") {
                getQuickPay();
            }
        });

        $("input[name='quantity']").change(function () {
            const reg = /^[1-9]+[0-9]*]*$/;
            if (!reg.test($(this).val())) {
                $(this).val(1);
            }
        });
        let defaultProduct = product;
        const allVariantList = allVariant[0] || [];
        for (let idx = 0; idx < allVariantList.length; idx++) {
            if (allVariantList[idx].InListing) {
                defaultProduct = allVariantList[idx];
            }
        }
        const item = {
            "ProductName": product.Name,
            "ProductID": String(defaultProduct.UniqueID),
            "SKU": defaultProduct.SKUProperties[0].SKU,
            "Categories": [defaultProduct.Category.Name],
            "ImageURL": location.origin + defaultProduct.MainImage[0].Url,
            "URL": location.href,
            "Price": defaultProduct.Price,
            "CurrencyCode": window.siteSettings.currencyRate.Value,
            "CurrencySymbol": window.siteSettings.currencyRate.Symbol,
            "CompareAtPrice": defaultProduct.OriginalPrice
        };
        $(document.body).trigger("event.klaviyotrack", { methodName: "track", trackName: "Viewed Product", trackParam: item });
        $(".product-info__add-to-cart").click(() => {
            $.loading.show({ selector: ".product-info__add-to-cart" });
            const endTime = new Date().getTime();
            const time = (endTime - window.startTime) / 1000;
            $(document.body).trigger("event.track", { type: 135, ltm: time });
            $(document.body).trigger("event.track", { type: 128 });
            shopAddToCart(0);
        });
        $(".product-info__buy-now").click(() => {
            $.loading.show({ selector: ".product-info__buy-now" });
            const endTime = new Date().getTime();
            const time = (endTime - window.startTime) / 1000;
            $(document.body).trigger("event.track", { type: 133, ltm: time });
            $(document.body).trigger("event.track", { type: 130 });
            shopAddToCart(1);
        });
        function getQueryVariable(variable) {
            const query = window.location.search.substring(1);
            const vars = query.split("&");
            if (!vars) {
                return false;
            }
            for (let i = 0; i < vars.length; i++) {
                const pair = vars[i].split("=");
                if (pair[0] == variable) {
                    return pair[1];
                }
            }
            return (false);
        }
        function shopAddToCart(addType) {
            $(document.body).trigger("event.track", { type: 2 });
            let fbclid = "";
            let _tk = "";
            fbclid = getQueryVariable('fbclid');
            fbclid = fbclid == false ? "" : fbclid;
            _tk = getQueryVariable("tk");
            _tk = _tk == false ? "" : _tk;
            if (addType == 1) {
                var param = {};
                var cart_item_num = 0;
                param.quantity = parseInt($("input[name='quantity']").val() || 1);
                param.product_id = $(".product-info__add-to-cart").attr("data-id");
                param.product_unique_id = $(".product-info__add-to-cart").attr("data-uniqueid");
                try {
                    if (localStorage.getItem("coupon_mail")) {
                        param.email = localStorage.getItem("coupon_mail");
                    }
                } catch (error) { }
                $.ajax({
                    url: `/api/buy_now?fbclid=${  fbclid}`,
                    headers: {
                        Accept: "application/json; charset=utf-8"
                    },
                    type: 'POST',
                    data: param,
                    "content-type": "application/x-www-form-urlencoded",
                    success (res) {
                        $.loading.hide();
                        if (res.no === 0) {
                            $(document.body).trigger("event.track", { type: 131 });
                            const items = [{
                                "UniqueID": $(".product-info__add-to-cart").attr("data-uniqueid"),
                                "ProductSKU": $(".product-info__add-to-cart").attr("data-sku"),
                                "Name": product.Name,
                                "Category": product.Category.Name,
                                "Quantity": parseInt($("input[name='quantity']").val() || 1),
                                "SellingPrice": $(".product-info__add-to-cart").attr("data-price")
                            }];
                            try {
                                Pixel_Event_Count(2);
                                Pixel_Event_Count(4);
                                $(document.body).trigger("event.track", { type: 142 });
                            } catch (e) { }
                            if (res.data.AmountLimitTip.length > 0) {
                                return $.toast.show({
                                    content: res.data.AmountLimitTip,
                                    type: "warning",
                                    timeOut: 3000
                                });
                            } 
                            window.location.href = `/${window.siteSettings.siteID}/checkouts/${res.data.OrderToken}`;
                            
                        } else {
                            $.toast.show({
                                content: res.data,
                                type: "warning"
                            });
                        }
                    }
                });
            } else {
                var param = {};
                var cart_item_num = 0;
                param.quantity = parseInt($("input[name='quantity']").val() || 1);
                param.product_id = $(".product-info__add-to-cart").attr("data-id");
                param.product_unique_id = $(".product-info__add-to-cart").attr("data-uniqueid");
                try {
                    if (localStorage.getItem("coupon_mail")) {
                        param.email = localStorage.getItem("coupon_mail");
                    }
                } catch (error) { }
                $.ajax({
                    url: `/api/updatecart?cur=${  window.siteSettings.currencyRate.Value  }&Event=AddToCart&fbclid=${  fbclid  }${_tk == "" ? "" : `&tk=${  _tk}`}`,
                    headers: {
                        Accept: "application/json; charset=utf-8"
                    },
                    type: 'PUT',
                    data: param,
                    "content-type": "application/x-www-form-urlencoded",
                    success (res) {
                        $.loading.hide();
                        if (res.AmountLimitTip.length > 0) {
                            $.toast.show({
                                content: res.AmountLimitTip,
                                type: "warning"
                            });
                            return;
                        }
                        $(document.body).trigger("event.track", { type: 129 });
                        if (navigator.cookieEnabled == false) {
                            const tk = res.OrderToken;
                            const url = window.location.href;
                            let _url = "";
                            if (!_tk) {
                                _url = `${url  }&tk=${  tk}`;
                                window.history.pushState(null, null, _url);
                            }
                        }
                        Pixel_Event_Count(2);
                        window.$(document).trigger('cart-drawer');
                        window.$(document).trigger('dj.common.cart.change', res);
                        const orderNameList = res.OrderItems.map((item) => item.PName);

                        let addedItem = {};

                        const orderList = res.OrderItems.map((item) => {
                            if (item.Product.UniqueID == param.product_unique_id) addedItem = item;
                            return {
                                "ProductID": item.Product.UniqueID,
                                "SKU": item.Product.SKUProperties[0].SKU,
                                "ProductName": item.Product.Name,
                                "Quantity": item.Quantity,
                                "ItemPrice": item.Price,
                                "RowTotal": item.Price * item.Quantity,
                                "ProductURL": location.origin + item.Url,
                                "ImageURL": location.origin + item.Product.MainImage[0].Url,
                                "ProductCategories": [item.Product.Category.Name]
                            };
                        });
                        const item = {
                            "$value": res.PaymentAmount,
                            "AddedItemProductName": addedItem.Product.Name,
                            "AddedItemProductID": String(param.product_id),
                            "AddedItemSKU": addedItem.Product.SKUProperties[0].SKU,
                            "AddedItemCategories": [addedItem.Product.Category.Name],
                            "AddedItemImageURL": location.origin + addedItem.Product.MainImage[0].Url,
                            "AddedItemURL": location.origin + addedItem.Url,
                            "AddedItemPrice": addedItem.Product.Price,
                            "AddedItemQuantity": param.quantity,
                            "ItemNames": orderNameList,
                            "CheckoutURL": `${location.origin  }/${window.siteSettings.siteID}/checkouts/${  res.OrderToken}`,
                            "Items": orderList,
                            "CurrencySymbol": window.siteSettings.currencyRate.Symbol,
                            "Language": window.siteSettings.language,
                            "CurrencyCode": window.siteSettings.currencyRate.Value,
                            "GlobalDiscountValue": res.GlobalDiscountValue
                        };
                        $(document.body).trigger("event.klaviyotrack", { methodName: "track", trackName: "Added to Cart", trackParam: item });
                    }
                });
            }
        }
        function isJsonString(str) {
            try {
                if (typeof JSON.parse(str) === "object") {
                    return true;
                }
            } catch (e) { }
            return false;
        }
        function getImageWidth(url, callback) {
            const img = new Image();
            img.src = url;
            { {/* 如果图片被缓存，则直接返回缓存数据 */ } }
            if (img.complete) {
                callback(img.width, img.height);
            } else {
                img.onload = function () {
                    callback(img.width, img.height);
                };
            }
        }
        $('#relative_product__container').lazy(() => {
            const related_count = 4, render = function () {
                const products = $(document.body).data("relative_products") || [];
                const page = $(document.body).data("relative_product_page") || 1;
                const contents = window.template('relative-product-art-tpl', { products });
                $("#relative_product__container")[products.length ? "show" : "hide"]().html(contents);
                $(document).trigger('product_list.update');
            };
            $(document).on("click", ".relative_product .relative_product__pagination", function () {
                const $view = $('.relative_product');
                const $list = $('.relative_product__content');
                const distance = $view.find(".relative_product__content > .relative_product__item:first").outerWidth();
                $list.stop().animate(
                    { scrollLeft: $list.scrollLeft() + { prev: -1, next: 1 }[$(this).data("direction")] * distance },
                    { duration: "150", easing: "linear" }
                );
            });
            $(window).resize($.debounce(render, 100));
        });
        const $body = $(document.body);
        { {/* 切换tab */ } }
        $body.on("click", ".product-info__label_tabs .product-info__desc-tab-header", function (e) {
            const _for = $(this).attr('for');
            const $cb = $(`input[id=${  _for  }]`);
            $('.product-info__label_tabs label').removeClass('product-info__label_tabs_checked');
            $(this).addClass('product-info__label_tabs_checked');
            $('.product-info__label_tabs').animate({
                scrollLeft: $('.product-info__label_tabs').scrollLeft() + $(this).offset().left + ($(this).width() / 2 - $(window).width() / 2)
            }, 200);
            $cb.addClass("pending").prop("checked", true);
            $(".product-info__desc-tab-cb:not(.pending)").prop("checked", false);
            $cb.removeClass("pending");
            e.preventDefault();
            return false;
        });
        let postData = {
            page: 1,
            per_page: 6,
            total: 0
        };
        if (window.siteSettings.commentEnabled) {
            getComments(true);
        }
        $("#shopview-reviews-write-btn").click(function () {
            const pid = $(this).parents(".shopview-reviews-container").attr("data-reviews-product-id");
            $(document.body).data("reviews-cur-product-id", pid).trigger("open_reviews_form");
        });
        $(document).on("open_reviews_form", (() => {
            $("#shopview-write-review").modal("show");
            $("body").css({
                overflow: "hidden"
            });
        }));
        $(".shopview-reviews__write-review__close").click(() => {
            const t = $("#shopview-write-review");
            t.length && t.modal("hide"), $("body").css({
                overflow: "auto"
            });
        });
        $(".shopview-reviews-file-input").change(function () {
            const formData = new FormData();
            const file = $(this)[0].files;
            const len = file.length;
            const wen = 0;
            const max_size = 1024 * 1024 * 5;
            const img = $("#shopview-write-review").find(".shopview-reviews__write-review__image img");
            if (file[0].size >= max_size) {
                $.toast.show({
                    content: window.macroValue.all_failed,
                    type: 'error'
                });
                return;
            }
            formData.append('file', file[0]);
            if (len + img.length > 3) return $(".shopview-reviews__write-review__upload input").val("");
            $.loading.show();
            $.ajax({
                url: "/admin2/comment/image/upload",
                type: "POST",
                data: formData,
                async: false,
                cache: false,
                contentType: false,
                processData: false,
                success (res) {
                    $.loading.hide();
                    if (res.no === 0) {
                        let _html = '<div class="tw-reviews-relative tw-reviews-w-30 tw-reviews-h-30 tw-reviews-mr-2.5 tw-reviews-inline-flex tw-reviews-items-center tw-reviews-justify-center tw-reviews-cursor-pointer tw-reviews-border tw-reviews-border-solid tw-reviews-border-light-border-color shopview-reviews__write-review__image">';
                        _html += `<img class="tw-reviews-relative tw-reviews-z-10 tw-reviews-max-w-full tw-reviews-max-h-full" src="${  res.data  }">`;
                        _html += '<i class="tw-reviews-absolute tw-reviews-p-4 tw-reviews-z-10 shopview-reviews__write-review__image-remove" style="right: -.75rem;top: -.75rem;">';
                        _html += '<svg xmlns="http://www.w3.org/2000/svg" width="16px" height="16px" viewBox="0 0 16 16">';
                        _html += '<path d="M9.08373973,8 L14.7840494,2.29705621 C15.0719835,2.00668579 15.0719835,1.53834033 14.7840494,1.24796991 L14.7500176,1.21817841 C14.4595331,0.928700933 13.9897734,0.928700933 13.6992889,1.21817841 L8.00110629,6.92750609 L2.30505063,1.21605044 C2.01481433,0.927983186 1.54668519,0.927983186 1.25644889,1.21605044 L1.2224172,1.24584194 C1.08024702,1.38371894 1,1.57335537 1,1.77144907 C1,1.96954277 1.08024702,2.15917921 1.2224172,2.29705621 L6.92272682,8 L1.2224172,13.7029438 C0.934483002,13.9933142 0.934483002,14.4616597 1.2224172,14.7520301 L1.25432191,14.7839496 C1.54455821,15.0720168 2.01268734,15.0720168 2.30292364,14.7839496 L8.00323328,9.08100577 L13.7035429,14.7839496 C13.9937792,15.0720168 14.4619083,15.0720168 14.7521446,14.7839496 L14.7819224,14.7520301 C15.0698566,14.4616597 15.0698566,13.9933142 14.7819224,13.7029438 L9.08161274,8 L9.08373973,8 Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path>';
                        _html += '</svg></i></div>';
                        $("#shopview-reviews-file-form").append(_html);
                        handleRemove();
                    } else {
                        $.toast.show({
                            content: window.macroValue.all_failed,
                            type: 'error'
                        });
                    }
                },
                error (error) {
                    $.loading.hide();
                    $.toast.show({
                        content: window.macroValue.all_failed,
                        type: 'error'
                    });
                }
            });
        });
        function handleRemove() {
            $(".shopview-reviews__write-review__image-remove").click(function () {
                $(this).parent().fadeOut("normal", (function () {
                    $(this).remove();
                }));
            });
        }
        $("#shopview-reviews__write-review__content").bind('input propertychange', () => {
            const ver = verification("content", $("#shopview-reviews__write-review__content").val());
            if (ver) {
                $($("#shopview-reviews__write-review__content").siblings(".shopview-reviews__write-review__tips")[0]).html('');
            }
        });
        $("#shopview-reviews__write-review__email").bind('input propertychange', () => {
            const ver = verification("email", $("#shopview-reviews__write-review__email").val());
            if (ver) {
                $($("#shopview-reviews__write-review__email").siblings(".shopview-reviews__write-review__tips")[0]).html('');
            }
        });
        $("#shopview-reviews__write-review__username").bind('input propertychange', () => {
            const ver = verification("username", $("#shopview-reviews__write-review__username").val());
            if (ver) {
                $($("#shopview-reviews__write-review__username").siblings(".shopview-reviews__write-review__tips")[0]).html('');
            }
        });
        $(".shopview-reviews__write-review__post").click(() => {
            const s = $(".shopview-reviews__write-review__item-edit_star .shopview-reviews-rating").attr("data-grade"),
                a = $("#shopview-reviews__write-review__content").val(),
                o = $("#shopview-reviews__write-review__email").val(),
                w = $("#shopview-reviews__write-review__username").val() || "",
                v = [];
            $("#shopview-write-review").find(".shopview-reviews__write-review__image img").each((function () {
                v.push($(this).attr("src"));
            }));
            const d = {
                Star: s * 1,
                unique_id: parseInt($(".product-info__add-to-cart").attr("data-uniqueid")),
                UserName: w,
                Content: a,
                Email: o,
                Images: v,
                variation_id: parseInt($("input[name='variant_id']").val() == "" ? 0 : $("input[name='variant_id']").val()),
                LanguageCode: siteSettings.lang
            };
            (d.UserName = w), verification("content", d.Content) && verification("email", d.Email) && verification("username", d.UserName) && $.ajax({
                url: `/api/get_comment`,
                headers: {
                    Accept: "application/json; charset=utf-8",
                    "Content-Type": "application/json; charset=utf-8",
                },
                type: "POST",
                beforeSend () {
                    $.loading.show();
                },
                data: JSON.stringify(d),
                success (res) {
                    $.loading.hide();
                    if (res.no == 0) {
                        $("body").css({
                            overflow: "auto"
                        });
                        $("#shopview-write-review").remove();
                        postData = {
                            page: 1,
                            per_page: 6,
                            total: 0
                        };
                        $.toast.show({
                            type: "success",
                            content: window.macroValue.shop_thank_text1
                        });
                        getComments(false);
                    } else {
                        $.toast.show({
                            type: "error",
                            content: window.macroValue.all_failed
                        });
                    }
                },
                error (t) {
                    $.loading.hide();
                    $.toast.show({
                        type: "error",
                        content: t
                    });
                }
            });
        });
        function verification(t, n) {
            switch (t) {
            case "email":
                return n ? !!/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(n) || (set_h($("#shopview-reviews__write-review__email").siblings(".shopview-reviews__write-review__tips")[0], macroValue.shop_review_wrong_email), !1) : (set_h($("#shopview-reviews__write-review__email").siblings(".shopview-reviews__write-review__tips")[0], macroValue.shop_review_experience), !1);
            case "content":
                return n !== "" || (set_h($("#shopview-reviews__write-review__content").siblings(".shopview-reviews__write-review__tips")[0], macroValue.shop_review_experience), !1);
            case "username":
                return n !== "" || (set_h($("#shopview-reviews__write-review__username").siblings(".shopview-reviews__write-review__tips")[0], macroValue.shop_review_empty_name), !1);
            default:
                $("#shopview-reviews__write-review__username").length && set_h($("#shopview-reviews__write-review__username").siblings(".shopview-reviews__write-review__tips")[0], ""), set_h($("#shopview-reviews__write-review__content").siblings(".shopview-reviews__write-review__tips")[0], ""), set_h($("#shopview-reviews__write-review__email").siblings(".shopview-reviews__write-review__tips")[0], "");
            }
        }
        function set_h(n, t) {
            $(n).html(t);
        }
        addClick();
        function addClick() {
            $(".shopview-reviews__write-review__item-edit_star .shopview-reviews-rating > span").click(function (n) {
                const i = $(this).prevAll("span").length + (n.offsetX < $(this).width() / 2 ? 1 : 1);
                const _html = getStar(i);
                $(".shopview-reviews__write-review__item-edit_star").html(_html);
                addClick();
            });
        }
        function getStar(comment_avg_star) {
            let _html = '<div class="tw-reviews-inline-block tw-reviews-whitespace-no-wrap tw-reviews-leading-none tw-reviews-align-middle tw-reviews-text-0 shopview-reviews-rating-wrap">';
            _html += `<div class="tw-reviews-inline-block tw-reviews-text-0 tw-reviews-text-review-color tw-reviews-align-middle shopview-reviews-rating" data-grade="${  comment_avg_star  }"`;
            _html += `data-comment_avg_star="${  comment_avg_star  }">`;
            _html += '';
            _html += '';
            _html += '';
            for (let i = 0; i < comment_avg_star; i++) {
                _html += '<span class="shopview-reviews__rating-active" style=" color:#000000">';
                _html += '<svg xmlns="http://www.w3.org/2000/svg" width="16px" height="16px" viewBox="0 0 16 16">';
                _html += '<path d="M8.38952243,2.73228964 L10.0085145,5.88178008 L13.6268078,6.38719035 C13.984352,6.43734556 14.1262983,6.85787777 13.8678488,7.09965164 L11.2498757,9.5495411 L11.8685476,13.0102511 C11.930147,13.3510494 11.5565334,13.6121137 11.2378236,13.4513598 L7.99983947,11.8168141 L4.76319444,13.4500738 C4.44448466,13.6108277 4.07087111,13.3510494 4.13247048,13.0089651 L4.75114239,9.54825507 L2.13183014,7.09965164 C1.87338062,6.85787777 2.01666611,6.43605953 2.37287115,6.38719035 L5.99116444,5.88178008 L7.6088174,2.73357567 C7.7695114,2.42235612 8.23016755,2.42235612 8.38952243,2.73228964 Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path>';
                _html += '</svg>';
                _html += '</span>';
            }
            for (w = 0; comment_avg_star && w < 5 - comment_avg_star; w++) {
                if (w == 0) {
                    _html += '<span class="shopview-reviews__rating-active" data-comment_avg_star="';
                    _html += comment_avg_star;
                    _html += '" style=" color:#000000;">';
                    _html += '<svg width="16px" height="16px" viewBox="0 0 16 16" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">';
                    _html += '<g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">';
                    _html += '<path d="M7.96723813,3.13005346 L9.68773353,6.34182696 L13.3928549,6.85936554 L10.709869,9.3700937 L11.3494204,12.947599 L7.99988154,11.2567402 L4.65159345,12.9463366 L5.29117857,9.36864283 L2.60694449,6.85934872 L6.31730598,6.34107819 L7.96723813,3.13005346 Z" stroke="currentColor" fill-rule="nonzero"></path>';
                    _html += '</g>';
                    _html += '</svg>`;';
                    _html += '<svg xmlns="http://www.w3.org/2000/svg" width="16px" height="16px" viewBox="0 0 16 16">';
                    _html += '<path d="M8.38952243,2.73228964 L10.0085145,5.88178008 L13.6268078,6.38719035 C13.984352,6.43734556 14.1262983,6.85787777 13.8678488,7.09965164 L11.2498757,9.5495411 L11.8685476,13.0102511 C11.930147,13.3510494 11.5565334,13.6121137 11.2378236,13.4513598 L7.99983947,11.8168141 L4.76319444,13.4500738 C4.44448466,13.6108277 4.07087111,13.3510494 4.13247048,13.0089651 L4.75114239,9.54825507 L2.13183014,7.09965164 C1.87338062,6.85787777 2.01666611,6.43605953 2.37287115,6.38719035 L5.99116444,5.88178008 L7.6088174,2.73357567 C7.7695114,2.42235612 8.23016755,2.42235612 8.38952243,2.73228964 Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path>';
                    _html += '</svg>';
                    _html += "</span>";
                    (l = comment_avg_star % 1) < .1 ? (_html += "", v = "0", _html += "") : l < .3 ? (_html += "", v = "30", _html += "") : l < .6 ? (_html += "", v = 100 * l, _html += "") : l < .75 ? (_html += "", v = "65", _html += "") : l < .9 ? (_html += "", v = "75", _html += "") : (_html += "", v = "99", _html += "");
                    _html += '<style>.shopview-reviews-rating .shopview-reviews__rating-active[data-comment_avg_star="';
                    _html += comment_avg_star;
                    _html += '"] svg:nth-child(2) {-webkit-clip-path: polygon(0 0,';
                    _html += v;
                    _html += "% 0, ";
                    _html += v;
                    _html += "% 100%, 0 100%);clip-path: polygon(0 0,";
                    _html += v;
                    _html += "% 0, ";
                    _html += v;
                    _html += "% 100%, 0 100%);</style>";
                } else {
                    _html += '<span style=" color:#000000;">';
                    _html += '<svg width="16px" height="16px" viewBox="0 0 16 16" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">';
                    _html += '<g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">';
                    _html += '<path d="M7.96723813,3.13005346 L9.68773353,6.34182696 L13.3928549,6.85936554 L10.709869,9.3700937 L11.3494204,12.947599 L7.99988154,11.2567402 L4.65159345,12.9463366 L5.29117857,9.36864283 L2.60694449,6.85934872 L6.31730598,6.34107819 L7.96723813,3.13005346 Z" stroke="currentColor" fill-rule="nonzero"></path>';
                    _html += '</g>';
                    _html += '</svg>';
                    _html += "</span>";
                }
            }
            return _html += '</div>';
        }
        function getComments(is_first) {
            if (is_first) {

                const {comments} = window;

                const results = comments.Results;
                if (results == null || results.length === 0) {
                    var _html = `<div class="shopview-reviews-container tw-reviews-col-span-12 tw-reviews-row-span-1 lazyload" id="shopview-reviews-${  new Date().getTime()  }" data-reviews-product-id="${  $(".product-info__add-to-cart").attr("data-uniqueid")  }" data-reviews-onlyimg="0">`;
                    _html += '<div class="tw-reviews-flex tw-reviews-flex-col tw-reviews-justify-center tw-reviews-items-center tw-reviews-text-center shopview-reviews-blank">';
                    _html += '<img src="/publicshare/resource/69/00f0bc1f-52cb-4dd7-9955-2b767f65f33b.PNG" >';
                    _html += `<div class="tw-reviews-mb-5 lg:tw-reviews-mb-8 shopview-reviews-blank__desc">${window.macroValue.no_reviews}</div>`;
                    _html += '</div></div>';
                    $(".shopview-reviews-content").html(_html);
                    
                } else {
                    const stars = {
                        "s5": 0,
                        "s4": 0,
                        "s3": 0,
                        "s2": 0,
                        "s1": 0
                    };
                    var _html = getCommentHtml(results);
                    const _page = getPageHtml(comments.Total);
                    for (let i = 0; i < results.length; i++) {
                        stars[`s${  parseInt(results[i].Star)}`] += 1;
                    }
                    $(".shopview-reviews-list").html(_html);
                    $(".shopview-reviews-content").append(_page);
                    const total = comments.Total;
                    postData.total = total;
                    $(".shopview-reviews-distributions-rating__progress").attr("max", total);
                    let score = 0;
                    let number = 0;
                    for (var k = 1; k < 6; k++) {
                        const key = `s${  k}`;
                        let val = stars[key] == 0 ? 0 : (stars[key] / total) * 100;
                        score += stars[key] * k;
                        if (stars[key] != 0) {
                            number += stars[key];
                        }
                        val = Math.round(val);
                        $(`.progress-${  k}`).attr("value", stars[key]);
                        $(`.start-${  k}`).html(`(${  stars[key]  })`);
                    }
                    const average = comments.AvgStar;
                    $(".all-reviews-num").html(comments.Total);
                    $(".score-view").html(comments.AvgStar);
                    for (var k = 1; k < 6; k++) {
                        if (average >= k) {
                            $(`.comment-form-content-star.score${  k}`).attr("src", "/publicshare/resource/78/12e502ee-5b65-432e-90da-3d95c54d7273.PNG");
                        } else if (average.toString().length >= 3 && Math.ceil(average) == k) {
                            $(`.comment-form-content-star.score${  k}`).attr("src", "/publicshare/resource/80/8d6842c9-7ac2-4d30-bbce-db867a9e67a8.PNG");
                        }
                    }
                    handleClick();
                }
            } else {
                $.loading.show();
                $.ajax({
                    url: `/api/get_comment?page=${  postData.page  }&per_page=${  postData.per_page  }&unique_id=${  $(".product-info__add-to-cart").attr("data-uniqueid")  }&variation_id=${product.VaritionID}`,
                    type: 'GET',
                    async: true,
                    success (res) {
                        $.loading.hide();
                        try {
                            let commentHtml, pageHtml;
                            const results = res.data.Results;
                            if (results.length === 0) {
                                return;
                            }
                            // postData.page = res.data.Total;
                            commentHtml = getCommentHtml(results);
                            pageHtml = getPageHtml(postData.total);
                            let _html = '<ul class="shopview-reviews-list">';
                            _html += `${commentHtml  }</ul>`;
                            _html += pageHtml;
                            $(".shopview-reviews-content").html(_html);
                            handleClick();
                        } catch (error) {
                            console.log(error);
                        }
                    }
                });
            }
        }
        function handleClick() {
            $(".shopview-reviews-pagination__item").click(function () {
                const t = $(this).parents(".shopview-reviews-container");
                const n = parseInt($(".product-info__add-to-cart").attr("data-id"));
                const i = {};
                postData.page = $(this).attr("data-page") / 1;
                getComments(false);
                document.querySelector('.shopview-reviews-header__rating_sum-text').scrollIntoView(true);
            });
            $(".shopview-reviews-img-item img").click(function () {
                let t = $(this)
                    , i = $("body")
                    , a = $(this).parents(".shopview-reviews-list__item_review_images").find(".shopview-reviews-img-item img")
                    , r = a.index(t)
                    , o = a.length
                    , s = {
                        currentIndex: r,
                        list: a.map(((n, t) => $(t).data("origin")
                        ))
                    };
                function l() {
                    $("#shopview-reviews-preview").fadeOut(200, (() => {
                        $("#shopview-reviews-preview").remove();
                    }
                    )),
                    $("body").css({
                        overflow: "auto"
                    });
                }
                function p() {
                    $(".shopview-reviews-preview__img-item").removeClass("shopview-reviews-preview__img-item_on"),
                    $(`.shopview-reviews-preview__img-item:eq(${  r  })`).addClass("shopview-reviews-preview__img-item_on"),
                    $(".shopview-reviews-preview__img-page").html(`${r + 1  }/${  o}`),
                    $(".shopview-reviews-preview__prev, .shopview-reviews-preview__next").show(),
                    r <= 0 && $(".shopview-reviews-preview__prev").hide(),
                    r >= a.length - 1 && $(".shopview-reviews-preview__next").hide();
                }
                function v(e) {
                    let n = ""
                        , t = (e = e || {}).list
                        , a = e.currentIndex
                        , r = e.i;
                    n += '<div class="shopview-reviews-preview" id="shopview-reviews-preview">\n  <div class="shopview-reviews-preview__header">\n    <div class="shopview-reviews-preview__close">×</div>\n  </div>\n  <div class="shopview-reviews-preview__body">\n    <div class="shopview-reviews-preview__body-left">\n      <div class="shopview-reviews-preview__prev" ',
                    t.length != 1 && a != 0 || (n += ' style="display:none" '),
                    n += '></div>\n    </div>\n    <div class="shopview-reviews-preview__body-middle">\n      <ul class="shopview-reviews-preview__img-list">\n        ';
                    for (r = 0; r < t.length; r++)
                        n += '\n        <li class="shopview-reviews-preview__img-item"><img class="lazyload" data-src="',
                        n += t[r],
                        n += '" alt=""></li>\n        ';
                    return n += '\n      </ul>\n      <div class="shopview-reviews-preview__img-page">1/2</div>\n    </div>\n    <div class="shopview-reviews-preview__body-right">\n      <div class="shopview-reviews-preview__next" ',
                    t.length != 1 && a != t.length - 1 || (n += ' style="" '),
                    n += '></div>\n    </div>\n  </div>\n  <div class="shopview-reviews-preview__footer"></div>\n</div>';
                }
                t.is("img") && (i.append(v(s)),
                $("#shopview-reviews-preview").hide().fadeIn(200),
                $("body").css({
                    overflow: "hidden"
                }),
                p(),
                $("#shopview-reviews-preview").on("click", ".shopview-reviews-preview__close", l).on("click", ".shopview-reviews-preview__img-item", l).on("click", ".shopview-reviews-preview__prev", (() => {
                    r--;
                    p();
                }
                )).on("click", ".shopview-reviews-preview__next", (() => {
                    r++;
                    p();
                }
                )));
            });
        }
        function getCommentHtml(results) {
            let _html = "";
            for (let i = 0; i < results.length; i++) {
                if (i >= postData.per_page) {
                    break;
                }
                _html += `<li class="shopview-reviews-list__item bootstrap" data-id="${  results[i].ID  }" data-like-status="0">`;
                _html += '<div class="shopview-reviews-list__item-view">';
                _html += '<div class="shopview-reviews-list__item_user">';
                _html += `<div class="shopview-reviews-list__item_user-name">${  results[i].UserName  }</div>`;
                _html += `<div class="shopview-reviews-list__item_user-product">${macroValue.comment_style}${  results[i].Specification  }</div>`;
                _html += `<div class="shopview-reviews-list__item_user-notranslate">${macroValue.comment_date}${  results[i].CommentTime  }</div>`;
                _html += '</div>';
                _html += '<div class="shopview-reviews-list__item_review">';
                _html += '<div class="shopview-reviews-rating">';
                for (var k = 1; k < 6; k++) {
                    _html += '<span class="shopview-reviews__rating-active">';
                    const key = `s${  k}`;
                    if (results[i].Star >= k) {
                        _html += '<img class="comment-form-content-star" src="/publicshare/resource/78/12e502ee-5b65-432e-90da-3d95c54d7273.PNG" />';
                    } else if (results[i].Star.toString().length >= 3 && Math.ceil(results[i].Star) == k) {
                        _html += '<img class="comment-form-content-star" src="/publicshare/resource/80/8d6842c9-7ac2-4d30-bbce-db867a9e67a8.PNG" />';
                    } else {
                        _html += '<img class="comment-form-content-star" src="/publicshare/resource/90/a378a161-e1ac-4b9f-bddd-da96dfd684ac.PNG" />';
                    }
                    _html += '</span>';
                }
                _html += '</div>';
                _html += `<div class="shopview-reviews-list__item_review_content">${  results[i].Content  }</div>`;
                _html += '<div class="shopview-reviews-list__item_review_images">';
                if (results[i].Images) {
                    for (var k = 0; k < results[i].Images.length; k++) {
                        _html += '<div class="shopview-reviews-img-item">';
                        const _src = results[i].Images[k];
                        _html += `<img class="lazyloaded" data-origin="${  _src  }" data-src="${  _src  }" alt="" src="${  _src  }">`;
                        _html += '</div>';
                    }
                }
                _html += '</div>';
                _html += '</div>';
                _html += '</div>';
                _html += '</li>';
            }
            return _html;
        }
        function getPageHtml(total) {
            const is_full = total % postData.per_page === 0;
            const page = parseInt(total / postData.per_page) + (is_full ? 0 : 1);
            postData.page = postData.page < 1 ? 1 : postData.page;
            let html = '<div class="shopview-reviews-pagination">';
            const prev_disabled = postData.page <= 1 ? 'disabled' : '';
            const next_disabled = postData.page >= page ? 'disabled' : '';
            const lastPage = (postData.page - 1) <= 1 ? 1 : (postData.page - 1);
            const nextPage = (postData.page + 1) >= page ? page : (postData.page + 1);
            html += `<a class="shopview-reviews-pagination__item shopview-reviews-pagination__prev" ${  prev_disabled  } data-page="${  lastPage  }"></a>`;
            const width = $(window).width();
            const pageList = [];
            if (postData.page <= 5) {
                var forPage = page > 10 ? 10 : page;
                for (var i = 0; i < forPage; i++) {
                    pageList.push(i + 1);
                }
            } else {
                const start = postData.page - 4;
                var forPage = postData.page + 5 > page + 1 ? page + 1 : postData.page + 5;
                for (var i = start; i < postData.page + 1; i++) {
                    pageList.push(i);
                }
                for (var i = postData.page + 1; i < forPage; i++) {
                    pageList.push(i);
                }
            }
            for (var i = 0; i < pageList.length; i++) {
                const active = pageList[i] === postData.page ? 'shopview-reviews-pagination__item_on' : '';
                html += `<a class="shopview-reviews-pagination__item ${  active  }" data-page="${  pageList[i]  }">`;
                html += `<font style="vertical-align: inherit;"><font style="vertical-align: inherit;">${  pageList[i]  }</font></font>`;
                html += '</a>';
            }
            html += `<a class="shopview-reviews-pagination__item shopview-reviews-pagination__next" ${  next_disabled  }  data-page="${  nextPage  }"></a>`;
            html += '</div>';
            return html;
        }
        $(document).off("click.code_btn").on("click.code_btn", ".code_btn", (function (e) {
            const t = $(this);
            t.next(".coupon__copied").html("COPIED"),
            t.addClass("code_btn-show"),
            $.copy2Clipboard(t.find(".coupon_code_value").text()),
            $(".coupon_plugin__success").modal("show"),
            $(".coupon_plugin__modal").modal("hide"),
            setTimeout((() => {
                $(".coupon_plugin__success").modal("hide"),
                t.next(".coupon__copied").html("Copy code");
            }
            ), 3000),
            $(document).trigger("plugin_track", {
                eventName: "plugin_coupon_get_code",
                detail: {
                    discount_id: t.attr("data-id")
                }
            });
            try {
                const o = JSON.parse(sessionStorage.getItem("coupons") || "[]");
                o.push(t.find(".coupon_code_value").text()),
                sessionStorage.setItem("coupons", JSON.stringify(o));
            } catch (e) {
                console.log(e);
            }
        }));
        const cobj = window.siteSettings.coupon;
        if (typeof cobj === 'string') {
            $("#coupon_view").css("display", "none");
        } else {
            $("#coupon_view").css("display", "block");
            const steps = cobj.Steps;
            var _html = '';
            const {off_label} = window.macroValue;
            const money_txt = window.macroValue.order_over_label;
            const {get_label} = window.macroValue;
            const copy_label = window.macroValue.copy_code;
            const {all_success} = window.macroValue;
            if (steps.length > 1) {
                $("#ModalCoupon").css("display", "block");
                let code_html = '';
                for (var i = 0; i < steps.length; i++) {
                    if (i < 3) {
                        if (steps[i].Discount > 0) {
                            _html += `<label class="coupon_plugin__label">${  steps[i].Discount * 100  }% ${  off_label  }</label>`;
                        } else {
                            _html += `<label class="coupon_plugin__label">- ${  formatPrice(window.siteSettings.currencyRate, steps[i].CutOff)  }</label>`;
                        }
                    }
                    var off_value = '';
                    if (steps[i].Discount > 0) {
                        off_value = `${steps[i].Discount * 100  }% ${  off_label}`;
                    } else {
                        off_value = `- ${  formatPrice(window.siteSettings.currencyRate, steps[i].CutOff)}`;
                    }
                    code_html += '<div class="coupon_plugin__coupon bootstrap">';
                    code_html += '<div class="rules__first-line d-flex">';
                    code_html += money_txt.split('<span class="money"></span>').join(`<span class="money">${  formatPrice(window.siteSettings.currencyRate, steps[i].Amount)  }</span>`);
                    code_html += `<span class="off">${  off_value  }</span>`;
                    code_html += '<div class="coupon_plugin__coupon-divider"></div>';
                    code_html += '</div>';
                    code_html += '<div class="rules__second-line d-flex align-items-center justify-content-center">';
                    code_html += `<button data-code="${  cobj.Code  }" data-id="33687af0-3a2e-4400-a235-aff768f550ea" class="code_btn" type="button">`;
                    code_html += `<span>${  get_label  }</span>`;
                    code_html += `<span>${  cobj.Code}`;
                    code_html += '<svg t="1636014467091" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3148" width="12" height="12"><path d="M928 256H768V96c0-17.066667-14.933333-32-32-32h-640C78.933333 64 64 78.933333 64 96v640c0 17.066667 14.933333 32 32 32H256v160c0 17.066667 14.933333 32 32 32h640c17.066667 0 32-14.933333 32-32v-640c0-17.066667-14.933333-32-32-32zM128 704V128h576v128H288c-17.066667 0-32 14.933333-32 32V704H128z m768 192H320V320h576v576z" fill="#ffffff" p-id="3149"></path></svg>';
                    code_html += '</span>';
                    code_html += `<textarea class="coupon_code_value" style="position:absolute;left:-99999px;">${  cobj.Code  }</textarea>`;
                    code_html += '</button>';
                    code_html += `<div class="coupon__copied">${  copy_label  }</div>`;
                    code_html += '</div>';
                    code_html += '</div>';
                }
                $(".coupon-body").html(code_html);
                $(".coupon-list").html(_html);
            } else {
                const copy_success = window.macroValue.copy_successfully;
                var off_value = '';
                if (steps[0].Discount > 0) {
                    off_value = `<span class="off">${  steps[0].Discount * 100  }% ${  off_label  }</span>`;
                } else {
                    off_value = `<span class="off">‒<span class="money">${  formatPrice(window.siteSettings.currencyRate, steps[0].CutOff)  }</span></span>`;
                }
                var _html = '<div class="coupon_plugin__single plugin_modals-coupon">';
                _html += '<div class="coupon_plugin__coupon bootstrap">';
                _html += '<div class="rules__first-line d-flex one-coupon-first">';
                _html += money_txt.split('<span class="money"></span>').join(`<span class="money">${  formatPrice(window.siteSettings.currencyRate, steps[0].Amount)  }</span>`);
                _html += off_value;
                _html += '<div class="coupon_plugin__coupon-divider"></div>';
                _html += '</div>';
                _html += '<div class="rules__second-line d-flex align-items-center justify-content-center">';
                _html += `<button data-code="${  cobj.Code  }" data-id="d9a484da-3fe2-47fa-b8cf-6ed993f25f2f" class="code_btn" type="button">`;
                _html += `<span>${  get_label  }</span>`;
                _html += `<span>${  cobj.Code  }<i class="sep-font-copy sep-font"></i></span>`;
                _html += `<textarea class="coupon_code_value" style="position:absolute;left:-99999px;">${  cobj.Code  }</textarea>`;
                _html += '</button>';
                _html += `<div class="coupon__copied">${  copy_label  }</div>`;
                _html += '</div>';
                _html += '</div>';
                _html += '</div>';
                _html += '<div class="modal fade coupon_plugin__success" data-backdrop="false" role="dialog" aria-hidden="true">';
                _html += '<div class="modal-dialog modal-dialog-centered justify-content-center">';
                _html += '<div class="modal-content">';
                _html += '<div class="coupon_plugin__success-text d-flex flex-column lazyload" data-bgset="/publicshare/globalresource/dollar.svg">';
                _html += `<div>${  all_success  }</div>`;
                _html += `<div>${  copy_success  }</div>`;
                _html += '</div>';
                _html += '</div>';
                _html += '</div>';
                _html += '</div>';
                $("#ModalCoupon").after(_html);
                $("#ModalCoupon").remove();
            }
        }

        function isBottomVisible(element) {
            const elementRect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            return Math.floor(elementRect.bottom) <= Math.floor(windowHeight);
        }
        function isTopVisible(element) {
            const elementRect = element.getBoundingClientRect();
            return elementRect.top > 20;
        }
        function setStickyElTop(fixedElement) {
            const isBeyondViewportHeight = fixedElement.offsetHeight > window.innerHeight;
            if (isBeyondViewportHeight) {
                fixedElement.style.top = `${window.innerHeight - fixedElement.offsetHeight  }px`;
            }
        }

        function initFixedElementHandler() {
            let fixedElement = null;
            if (conventionalSetting.description_position == "below") {
                fixedElement = document.querySelector(".properties-content");
                window.addEventListener('scroll', () => {
                    setStickyElTop(fixedElement);
                });
            } else if (conventionalSetting.description_position == "side") {
                fixedElement = document.querySelector(".product-imgs-container");
                setStickyElTop(fixedElement);
            }
        }

        initFixedElementHandler();

        function initPictureView() {
            new Viewer(document.querySelector('.product_detail_description_content'));
            new Viewer(document.querySelector('.main-img'));
            if (document.querySelector('.product-imgs-grid')) {
                new Viewer(document.querySelector('.product-imgs-grid'));
            }
        }
        initPictureView();

        function setLeftImageContainer() {
            function resizeSetHeightHanlder() {
                const WINDOW_WIDTH = 960;
                if (window.innerWidth >= WINDOW_WIDTH) {
                    const {height} = document.querySelector('.product-info__slide').getBoundingClientRect();
                    $('.product-image__thumbs_left').css({
                        height: `${height  }px`,
                    });
                }
            }
            resizeSetHeightHanlder();
            window.addEventListener("resize", resizeSetHeightHanlder);
        }

        setLeftImageContainer();
    });


});

// back to top
$(() => {
    const t = document.querySelector("[data-back-to-top]");
    t.addEventListener("click", () => {
        window.scrollTo(0, 0);
        $(document.body).trigger("event.track", { type: 23 });
    }),
    window.addEventListener("scroll", ((e) => {
        if (window.scrollY > 1080) {
            t.classList.add("active");
            $(".shoplazza-add-to-cart-simple").attr("style", "top: unset; bottom: 0px; z-index: 1029; max-height: 300px; position: unset; padding: 10px 0;");
            $("#section-footer").addClass("pd-90");
        } else {
            t.classList.remove("active");
            $(".shoplazza-add-to-cart-simple").attr("style", "top: unset; bottom: -100%; z-index: 1029; max-height: 0px; position: initial;");
            $("#section-footer").removeClass("pd-90");
        }
    }), {
        passive: !0
    });
});



$(() => {
    const SKU = product.SKUProperties.length ? product.SKUProperties[0].SKU : '';
    if (SKU.indexOf("MH") < 0) {
        $(".sale_alert-div").remove();
        return;
    }
    const ac = ["Grundbox JUST 1", "Grundbox GET 2", "Super-Box JUST 1", "Super-Box GET 2", "MYSTERY-BOX  JUST 1", "MYSTERY-BOX  GET 2"];
    const st = bb() * 100;
    siv(st);
    function ss(b) {
        const str = "aporhjbmvncjrovmbxvzzoeclolmqlpvsdffgfgf";
        let rest = "";
        for (let i = 0; i < b; i++) {
            const aa = Math.floor(Math.random() * (str.length));
            if (i == 0) {
                rest += str.substring(aa, aa + 1).toUpperCase();
            } else if (i < (b - 1)) {
                rest += '*';
            } else {
                rest += str.substring(aa, aa + 1);
            }
        }
        return rest;
    }
    function bb() {
        const num = Math.round(Math.random() * 10 + 10);
        return num;
    }
    function siv(t) {
        var interval = setInterval(() => {
            clearInterval(interval);
            sm();
        }, t);
    }
    function sm() {
        $(".sale_product-info-name").html(ss(5));
        const num = cc();
        const _html = ac[num + 1 > ac.length ? num - 1 : num];
        $(".sale_product-info-pname").html(`purchased【${  _html  }】`);
        $(".sale_alert-div").fadeIn(1500);
        setTimeout(() => {
            $(".sale_alert-div").fadeOut(1500);
            const st = bb();
            siv(st * 1000);
        }, 7000);
    }
    function cc() {
        const numdsf = Math.floor(Math.random() * (1 - 100) + 100);
        let i = 0;
        if (numdsf >= 1 && numdsf <= 5) {
            i = 0;
        } else if (numdsf >= 6 && numdsf <= 10) {
            i = 1;
        } else if (numdsf >= 11 && numdsf <= 30) {
            i = 2;
        } else if (numdsf >= 31 && numdsf <= 50) {
            i = 3;
        } else if (numdsf >= 51 && numdsf <= 70) {
            i = 4;
        } else if (numdsf >= 71 && numdsf <= 100) {
            i = 5;
        }
        return i;
    }
    window.addEventListener('message', (e) => {
        try {
            const obj = JSON.parse(e.data);
            if (obj.types == "btnClick") {
                const siteDomain = window.btoa(document.domain);
                $(document.body).trigger("event.googletrack", { et: 2102, dm: siteDomain, oid: paypalOrderID });
            }
        } catch (error) { }
    });
});

// 弹窗优惠券

$(() => {
    const SKU = product.SKUProperties.length ? product.SKUProperties[0].SKU : '';
    if (SKU.indexOf("MH") < 0) {
        $(".alert-plug").remove();
        return;
    }

    setTimeout(() => {
        $(".pt_popup").addClass("active");
        setTimeout(() => {
            $(".pt_popup").css("right", "28px");
            $(".pt_popup").removeClass("active").addClass("animation");
            setTimeout(removeAnimation, 2000);
        }, 1000);
        $("#u_email").change(() => {
            const mail = $("#u_email").val();
            if (mail.length > 0) {
                $(".alert-submit").removeAttr("disabled");
            } else {
                $(".alert-submit").attr("disabled", "disabled");
            }
        });
        $(".alert-submit").click(() => {
            const reg = /^\w+((.\w+)|(-\w+))@[A-Za-z0-9]+((.|-)[A-Za-z0-9]+).[A-Za-z0-9]+$/;
            const mail = $("#u_email").val();
            if (mail == "") {
                $(".alert_msg_11").removeClass("alert-hidden");
                $("#u_email").css("border-color", "#FF0000");
                return false;
            } if (!reg.test(mail)) {
                $(".alert_msg_11").removeClass("alert-hidden");
                $("#u_email").css("border-color", "#FF0000");
                return false;
            } 
            $(".alert_msg_11").addClass("alert-hidden");
            $("#u_email").css("border-color", "");
            $.loading.show();
            try {
                $(document.body).trigger("event.track", { type: 999 });
            } catch (error) { }
            $.ajax({
                url: `/api/coupon?email=${  mail}`,
                type: "POST",
                data: {},
                success (res) {
                    $.loading.hide();
                    if (res.no === 0) {
                        localStorage.setItem("coupon_mail", mail);
                        $(".source-b").removeClass("alert-hidden");
                        $(".source-a").addClass("alert-hidden");
                        $(".alert-code_div").html(window.macroValue.alert_msg_9 + res.data);
                        $(".coupon-msg").removeClass("d-none");
                        localStorage.setItem("coupon_mail_code", res.data);
                    } else if (res.no === 1) {
                        localStorage.setItem("coupon_mail", mail);
                        $(".source-b").removeClass("alert-hidden");
                        $(".source-a").addClass("alert-hidden");
                        $(".alert-code_div").html(window.macroValue.alert_msg_9 + res.data);
                        $(".coupon-msg").removeClass("d-none");
                        localStorage.setItem("coupon_mail_code", res.data);
                    } else {
                        $.toast.show({
                            content: window.macroValue.all_failed,
                            type: 'error'
                        });
                    }
                },
                error (error) {
                    $.loading.hide();
                    $.toast.show({
                        content: window.macroValue.all_failed,
                        type: 'error'
                    });
                }
            });
            
        });

    }, window.siteSettings.landing_coupon_alert_time * 1000);
    $(".close-alert-window").click(() => {
        $(".alert-plug").addClass("alert-hidden");
        $(".source-a").removeClass("alert-hidden");
        $(".source-b").addClass("alert-hidden");
        $(".alert-submit").attr("disabled", "disabled");
        $("#u_email").val("");
        $(document.body).trigger("event.track", { type: 998 });
    });
    $(".pt_popup").click(() => {
        $(".alert-plug").removeClass("alert-hidden");
        if (localStorage.getItem("coupon_mail") && localStorage.getItem("coupon_mail") != null) {
            $(".source-b").removeClass("alert-hidden");
            $(".source-a").addClass("alert-hidden");
            $(".alert-code_div").html(window.macroValue.alert_msg_9 + localStorage.getItem("coupon_mail_code"));
            $(".coupon-msg").removeClass("d-none");
        }
    });
    function removeAnimation() {
        $(".pt_popup").removeClass("animation");
        setTimeout(addAnimation, 5000);
    }
    function addAnimation() {
        $(".pt_popup").addClass("animation");
        setTimeout(removeAnimation, 2000);
    }
});


function Pixel_Event_Count(type, country, val) {
    let query = "EventName=";
    query += (type == 1 ? "PageView" : type == 2 ? "AddToCart" : type == 3 ? "AddPaymentInfo" : type == 4 ? "InitiateCheckout" : "Purchase");
    if (type == 5) {
        query += `&DeliveryCountry=${  country  }&Value=${  val}`;
    }
    $.ajax({
        headers: {
            Accept: "application/json; charset=utf-8",
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*"
        },
        type: 'get',
        url: `/tracking/pixel?${  query}`
    });
}

// combo
$(() => {
    if ($('.product-info__combo')[0]) {
        const urlParams = new URLSearchParams(window.location.search);
        const productID = urlParams.get('product_id');
        $(`.product-info__combo a[data-productID=${productID}]`).addClass('checked_combo');

        $('.product-info__combo a[data-productID]').each(function () {
            const href = $(this).attr('href');
            const currentPathname = href.split('?')[0];
            const currentQuery = href.split('?')[1];
            const searchParams = new URLSearchParams(window.location.search);
            const currentParams = new URLSearchParams(currentQuery);
            currentParams.forEach((value, key) => {
                searchParams.set(key, value);
            });

            $(this).attr('href', `${currentPathname}?${searchParams.toString()}`);
        });
    }
});