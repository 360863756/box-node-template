import $ from 'jquery';
import { formatPrice } from '@/util/util';
import { pixelEventCount } from '@/util/pixelEventCount';
import '@/util/jqueryEx';
import './index.css';

window.$ = $;

const cartObj = {};
// cartObj.payment_settings = SHOPLAZZA.payment_settings;
cartObj.settings = null;
cartObj.section = null;
cartObj.cart_recommended_products_number = 0;
cartObj.is_cart_recommended_products_show = false;


window.ORDER_FORMATE_PRICE = formatPrice(window.CART_DRAWER_DATA.currencyRate, 33333.12);
window.STAND_FORMATE_PRICE = formatPrice(window.CART_DRAWER_DATA.currencyRate, 33333.12);
window.CURRENCY_CODE = window.CART_DRAWER_DATA.currency_code;
window.CURRENCY_ORDER_CODE = window.CART_DRAWER_DATA.currency_code;

function formatPriceArr(priceArr, isOrder) {
    let standFormate;
    let currency_code;
    if(isOrder){
        standFormate = window.ORDER_FORMATE_PRICE;
        currency_code = window.CURRENCY_ORDER_CODE;
    } else {
        standFormate = window.STAND_FORMATE_PRICE;
        currency_code = window.CURRENCY_CODE;
    }
    // 检测小数点格式为,还是.
    const flag = standFormate.toString().indexOf(".") >= 0;
    //检测是否为货币数字没有小数点的国家
    const special = ["JPY"];
    const isSpecial = special.indexOf(currency_code) >= 0;
    for (var index = 0; index < priceArr.length; index++) {
        priceArr[index] = Number(priceArr[index]).toFixed(2);
        if (!flag) {
            priceArr[index] = priceArr[index].toString().replace(",", ".");
        }
        if (!isSpecial) {
            priceArr[index] = String(Number(priceArr[index]).toFixed(2));
        } else {
            priceArr[index] = String(parseInt(priceArr[index]));
        }
        priceArr[index] = standFormate.toString().replace(/[1-9][0-9]*([\.|\,][0-9]{1,2})?/, priceArr[index]);
        if (!flag) {
            priceArr[index] = priceArr[index].toString().replace(".", ",");
        }
    }
    priceArr[index] = standFormate.toString().replace(/[1-9][0-9]*([\.|\,][0-9]{1,2})?/, priceArr[index]);
    if (!flag) {
        priceArr[index] = priceArr[index].toString().replace(".", ",");
    }
    return priceArr;
}

$(() => {
    let pixelInit = false;
    const shop_host = window.location.host;
    let hasError = false;
    let couponObj = {};
    let all_invalid = true;

    function getQueryVariable(variable) {
        const query = window.location.search.substring(1);
        const vars = query.split("&");
        if(!vars){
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

    $.fn.asyncTrigger || ($.fn.asyncTrigger = function (eventName, eventData, callback) {
        const $this = $(this);
        const listeners = $this.data(`${eventName  }.listeners`) || [];
        const run = function () {
            const fn = listeners.shift();
            if (!fn) {
                return callback(false, eventData);
            }
            fn(eventData, (error, res) => {
                if (error) {
                    return callback(error);
                }
                eventData = res;
                run();
            });
        };
        run();
        return this;
    });
    $.fn.asyncOn || ($.fn.asyncOn = function (eventName, callback) {
        const $this = $(this);
        const listeners = $this.data(`${eventName  }.listeners`) || [];
        listeners.push(callback);
        $this.data(`${eventName  }.listeners`, listeners);
        return this;
    });

    $.fn.asyncOff || ($.fn.asyncOff = function (eventName, callback) {
        const $this = $(this);
        const listeners = $this.data(`${eventName  }.listeners`) || [];
        const idx = listeners.indexOf(callback);
        idx > -1 && listeners.splice(idx, 1);
        $this.data(`${eventName  }.listeners`, listeners);
        return this;
    });


    $(document).ajaxComplete((e, xhr, config) => {
        if (config.url == "/api/cart" && config.type == "POST" && xhr.status == 200) {
            const {variant_id} = $.params(`?${  config.data}`);
            variant_id && (cart.model.selected.push(variant_id));
            $(document).trigger('dj.cart.refresh');
        }
    });

    var cart = {
        init (cartObj) {
            cart.model.selected = (cartObj.OrderItems || []).map((item) => item.ID);
            cart.render(cartObj);
            cart.bindEvents();
        },
        settings: {},
        model: {
            selected: [],
            cartObj: {},
            timeout: 0
        },
        render (cartObj) {
            window.cartObj = cartObj;
            cart.model.cartObj = cartObj; // save model
            cartObj.all_selected = (cartObj.OrderItems || [])
                .filter((item) => item.available)
                .every((item) => cart.model.selected.indexOf(item.variant_id) !== -1);

            cartObj.available_items = (cartObj.OrderItems || [])
                .filter((item) => item.available);

            cartObj.available_items_count = 0;
            cartObj.available_items.map((item) => {
                cartObj.available_items_count += (item.quantity - 0);
            });

            cartObj.selected_count = cart.model.selected.length;
            const initialValue = $('.cart_progress-bar').data('width') || 0;
            let discountPrice = 0;
            Object.keys($.discountPrice || {}).map((i) => discountPrice += ($.discountPrice[i] - 0));
            const items = cartObj.OrderItems;
            let cid = "";
            const strs = window.CART_DRAWER_MACRO_VALUE.your_bag;
            let _html = '<div class="tw-flex tw-flex-col tw-min-h-full">';
            _html += '<div class="tw-flex tw-justify-between tw-sticky tw-top-0 tw-z-dropdown tw-px-5 tw-bg-bg-color tw-border-0 tw-border-solid tw-border-b tw-border-light-border-color tw-h-12.5 tw-box-border">';
            _html += `<div class="tw-text-title-color type-heading-font-family tw-text-sm tw-leading-1.4 tw-tracking-normal tw-flex tw-items-center">${strs}</div>`;
            _html += '<div class="cart_drawer-close tw-cursor-pointer tw-px-4 tw--mr-4 tw-flex tw-items-center tw-justify-center">';
            _html += '<svg xmlns="http://www.w3.org/2000/svg" width="16px" height="16px" viewBox="0 0 16 16">';
            _html += '<path d="M9.08373973,8 L14.7840494,2.29705621 C15.0719835,2.00668579 15.0719835,1.53834033 14.7840494,1.24796991 L14.7500176,1.21817841 C14.4595331,0.928700933 13.9897734,0.928700933 13.6992889,1.21817841 L8.00110629,6.92750609 L2.30505063,1.21605044 C2.01481433,0.927983186 1.54668519,0.927983186 1.25644889,1.21605044 L1.2224172,1.24584194 C1.08024702,1.38371894 1,1.57335537 1,1.77144907 C1,1.96954277 1.08024702,2.15917921 1.2224172,2.29705621 L6.92272682,8 L1.2224172,13.7029438 C0.934483002,13.9933142 0.934483002,14.4616597 1.2224172,14.7520301 L1.25432191,14.7839496 C1.54455821,15.0720168 2.01268734,15.0720168 2.30292364,14.7839496 L8.00323328,9.08100577 L13.7035429,14.7839496 C13.9937792,15.0720168 14.4619083,15.0720168 14.7521446,14.7839496 L14.7819224,14.7520301 C15.0698566,14.4616597 15.0698566,13.9933142 14.7819224,13.7029438 L9.08161274,8 L9.08373973,8 Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path>';
            _html += '</svg>';
            _html += '</div>';
            _html += '</div>';
            if(items == null || items.length <= 0){
                const css_str = `background-color:${  window.CART_DRAWER_DATA.globalConfig.color_button_bg  };color:${  window.CART_DRAWER_DATA.globalConfig.color_button_text  };`;
                _html += '<div class="tw-flex tw-flex-col tw-items-center tw-justify-center" style="margin-top: 27vh;">';
                _html += '<svg xmlns="http://www.w3.org/2000/svg" width="44px" height="44px" viewBox="0 0 44 44">';
                _html += '<path d="M42,5 L42,39 L2,39 L2,5 L42,5 Z M40.6,6.4 L3.4,6.4 L3.4,37.6 L40.6,37.6 L40.6,6.4 Z M13.3084112,11 L13.3119882,11.2517885 C13.4452298,15.9355731 17.2839827,19.6915888 22,19.6915888 C26.712955,19.6915888 30.5497844,15.9404494 30.6877475,11.2609115 L30.6915888,11 L32,11 L31.9965203,11.2664041 C31.8553037,16.6661071 27.4337693,21 22,21 C16.5707601,21 12.1520683,16.6733292 12.0038418,11.2799048 L12,11 L13.3084112,11 Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path>';
                _html += '</svg>';
                _html += `<div class="tw-tracking-normal tw-leading-1.1 tw-my-6 tw-text-text-font-size">${  window.CART_DRAWER_MACRO_VALUE.cart_empty  }</div>`;
                _html += `<a class="tw-inline-flex tw-items-center tw-justify-center tw-no-underline tw-text-btn-text-color tw-bg-btn-bg-color tw-border tw-border-btn-bg-color${  window.CART_DRAWER_DATA.globalConfig.type_button_same_with === "heading" ? 'type-heading-font-family' : 'type-text-font-family'  }${window.CART_DRAWER_DATA.type_button_text_uppercase_on ? 'tw-uppercase' : ''  }lg:hover:tw-opacity-75 lg:active:tw-opacity-75 tw-text-sm tw-leading-none tw-tracking-normal tw-min-h-10${  window.CART_DRAWER_DATA.globalConfig.general_style === "round" ? 'tw-rounded' : ''   }" href="/" data-track="cart-continue-shopping" style="min-width: 190px;${css_str}">${  window.CART_DRAWER_MACRO_VALUE.cart_shop_now  }</a>`;
                _html += '</div></div>';
            } else {
                _html += '<div class="tw-px-5 tw-py-7.5 tw-flex-grow tw-relative">';
                let count = 0;
                for (let j = 0; j < items.length; j++) {
                    const item = items[j];
                    cid += `${item.Product.CategoryID  },`;
                    const variant_id = item.Product.VaritionID != 0 ? item.Product.VaritionID : '';
                    count += item.Quantity;
                    const product_price = item.Product.Price;
                    const product_num = item.Quantity;
                    let products_price = (Number(product_price) * Number(product_num)).toFixed(2);
                    let originalPrice = (Number(item.Product.OriginalPrice) * Number(product_num)).toFixed(2);
                    const productUniqueId = item.Product.UniqueID;
                    products_price = formatPrice(window.CART_DRAWER_DATA.currencyRate, products_price);
                    originalPrice = formatPrice(window.CART_DRAWER_DATA.currencyRate, originalPrice);
                    const variationAttr = item.Product.VariationAttributeValues;
                    // var maxAvailable = item.available_quantity;
                    if(item.Invalid == false){
                        all_invalid = false;
                    }
                    const _class = item.Invalid == true ? " cart-invalid-product" : "";
                    _html += `<div class="cart__item cart__item_enabled tw-grid tw-grid-cols-cart-grid-drawer first:tw-mt-0 tw-gap-x-5 ${_class}" style="max-width: 100%;" data-id="${item.Product.ID}" data-uniqueid="${productUniqueId}" data-track="item" data-track-id="${item.Product.ID}" data-cart-id="item${j}" data-track-number="${item.Quantity}" data-track-price="${item.Product.Price}" data-track-name="${item.Product.Name}">`;
                    _html += `<a class="tw-text-0" href="javascript:;" data-track-type="image" data-track-product_id="${item.Product.ID}" style="-ms-grid-column: 1;">`;
                    _html += `<img class="${  window.CART_DRAWER_DATA.globalConfig.general_style === "round" ? 'tw-rounded-lg' : ''  }tw-w-full" alt="${item.Product.Name}" src="${item.Product.MainImage.length > 0 ? item.Product.MainImage[0].Url : item.Product.Images[0].Url}">`;
                    _html += '</a>';
                    _html += '<div class="tw-flex tw-flex-col" style="-ms-grid-column: 2;margin: 0 1.25rem;">';
                    _html += `<a class="tw-mb-3 tw-block tw-no-underline tw-text-sm tw-text-title-color type-heading-font-family tw-leading-1.3 tw-tracking-normal ${  window.CART_DRAWER_DATA.globalConfig.type_snippet_text_uppercase_on ? 'tw-uppercase' : ''  }p-name" href="javascript:;">${item.Product.Name}</a>`;
                    _html += '<div class="tw-mb-3 empty:tw-hidden">';
                    if(item.Product.VaritionID != 0 && variationAttr){
                        let vValue = "";
                        let vLabel = "";
                        for (let k = 0; k < variationAttr.length; k++) {
                            vLabel = variationAttr[k].VariationAttribute.Name;
                            vValue = variationAttr[k].Value;
                            _html += `<div class="tw-mb-1.25 last:tw-mb-0 tw-text-light-text-color tw-text-sm tw-tracking-normal tw-leading-none tw-pr-4 two_line_text_truncate">${vLabel}: ${vValue}</div>`;
                        }
                    }
                    _html += '</div>';
                    _html += `<div class="tw-flex tw-mt-auto tw-w-24 tw-h-7.5 tw-box-border tw-border tw-border-solid tw-border-btn-bg-color ${  window.CART_DRAWER_DATA.globalConfig.general_style === "round" ? 'tw-rounded' : ''  } num-select">`;
                    _html += `<a href="javascript:;" data-track="cart-minus-quantity" data-track-type="button" data-track-product_id="${item.Product.ID}" def="${item.Product.ID}" class="cart__counter tw-flex tw-text-btn-bg-color tw-items-center tw-justify-center tw-w-1/3 tw-h-full tw-text-center " alt="-">`;
                    _html += '<svg width="12px" height="12px" viewBox="0 0 12 12">';
                    _html += '<polygon transform="translate(6.000000, 6.000000) rotate(-540.000000) translate(-6.000000, -6.000000) " points="1 5 11 5 11 7 1 7" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></polygon>';
                    _html += '</svg>';
                    _html += '</a>';
                    _html += `<input data-track-type="input" data-track-product_id="${item.Product.ID}" data-uniqueid="${productUniqueId}" class="cart__qty-input tw-bg-transparent tw-text-sm tw-text-text-color tw-border-none tw-text-center tw-outline-none tw-w-1/3 tw-h-full tw-p-0 " name="update[${item.Product.ID}]" count="${item.Product.ID}" def="${item.Product.ID}" type="number" step="1" value="${product_num}" min="0" max="100" />`;
                    _html += `<a href="javascript:;" data-track="cart-add-quantity" data-track-type="button" data-track-product_id="${item.Product.ID}" def="${item.Product.ID}" class="cart__counter tw-text-btn-bg-color tw-flex tw-items-center tw-justify-center tw-w-1/3 tw-h-full  tw-text-center " alt="+" min="1" max="100">`;
                    _html += '<svg width="12px" height="12px" viewBox="0 0 12 12">';
                    _html += '<polygon id="1" points="7 1 7 5 11 5 11 7 6.999 7 7 11 5 11 4.999 7 1 7 1 5 5 5 5 1"  fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></polygon>';
                    _html += '</svg>';
                    _html += '</a>';
                    _html += '</div>';
                    _html += '</div>';
                    _html += '<div class="tw-text-right" style="-ms-grid-column: 3;">';
                    _html += `<div class="money tw-block tw-text-price-color tw-text-sm tw-tracking-normal tw-leading-none ${  window.CART_DRAWER_DATA.globalConfig.type_price_same_with === "heading" ? 'type-heading-font-family' : 'type-text-font-family'  }">${products_price}</div>`;
                    if(item.Product.OriginalPrice > item.Product.Price){
                        _html += `<del class="money tw-mt-1.25 tw-block tw-text-compare-at-price-color tw-text-sm tw-tracking-normal tw-leading-none ${  window.CART_DRAWER_DATA.globalConfig.type_price_same_with === "heading" ? 'type-heading-font-family' : 'type-text-font-family'  }">${originalPrice}</del>`;
                    }
                    _html += `</div></div><div class="invalid-msg${_class ? " invalid-product" : ""}">${  window.CART_DRAWER_MACRO_VALUE.region_no_stock  }</div>`;
                }
                if(cid.length > 0 && pixelInit == false){
                    cid = cid.substr(0, cid.length - 1);
                    const script = document.createElement("script");
                    script.type = "text/javascript";
                    script.src = `/etrack/tag2/site_get.js?host=${shop_host}&cid=${cid}`;
                    script.onload = function() {
                        pixelInit = true;
                    };
                }
                var format_result = formatPriceArr([(cartObj.GlobalDiscountValue).toFixed(2)]);
                let show_result8 = "none";
                let price_result8 = "";
                let show_result9 = "none";
                let price_result9 = "";
                const freeRemain = "*Only away from FREE shipping";
                let _coupon_code = hasError ? couponObj.code : "";
                let code_message = hasError ? couponObj.msg : "";
                let price_result10 = "";
                let show_result10 = "none";
                if (cartObj.GlobalDiscountValue >= 0.1) {
                    const format_result8 = formatPriceArr([(cartObj.GlobalDiscountValue).toFixed(2)]);
                    price_result8 = formatPrice(window.CART_DRAWER_DATA.currencyRate, cartObj.GlobalDiscountValue);
                    show_result8 = "";
                }
                if(cartObj.DiscountValue >= 0.01 || cartObj.CouponDiscountValue >= 0.001){
                    _coupon_code = hasError ? couponObj.code : cartObj.Coupon.Code;
                    if (cartObj.BundleDiscountValue >= 0.001) {
                        const format_result9 = formatPriceArr([(cartObj.BundleDiscountValue).toFixed(2)],true);
                        price_result9 = formatPrice(window.CART_DRAWER_DATA.currencyRate, cartObj.BundleDiscountValue);
                        show_result9 = "";
                    }
                    if(cartObj.CouponDiscountValue >= 0.001){
                        const CouponDiscountValue = (cartObj.CouponDiscountValue).toFixed(2);
                        price_result10 = formatPrice(window.CART_DRAWER_DATA.currencyRate, cartObj.CouponDiscountValue);
                        code_message = hasError ? code_message : `${window.CART_DRAWER_MACRO_VALUE.checkout_discount_on  } ${  price_result10}`;
                        show_result10 = "";
                    }
                }
                let AwayFromFreeShipping = Number(cartObj.DeliveryMethod.FreeShippingOver);
                AwayFromFreeShipping = Number(AwayFromFreeShipping.toFixed(2));
                const freeShippingType = cartObj.NewDeliveryMethod.FreeShippingOver;
                let shipping_fee = "";
                if(freeShippingType > 0){
                    const shippingfee1 = window.CART_DRAWER_MACRO_VALUE.all_awayfromshippingfee2_1;
                    const shippingfee2 = window.CART_DRAWER_MACRO_VALUE.all_awayfromshippingfee2_2;
                    const format_result4 = formatPriceArr([freeShippingType]);
                    shipping_fee = shippingfee1 + format_result4[0] + shippingfee2;
                } else if(freeShippingType === 0) {
                    shipping_fee = window.CART_DRAWER_MACRO_VALUE.all_awayfromshippingfee3;
                } else {
                    shipping_fee = '';
                }
                _html += '<div style="display: none;" class="tw-flex cart_loading_mask tw-items-center tw-justify-center tw-bg-white tw-bg-opacity-30 tw-absolute tw-w-full tw-h-full tw-top-0 tw-left-0 tw-z-10">';
                _html += '<div class="spinner tw-my-0 tw-mx-auto tw-w-16 tw-text-center">';
                _html += '<div class="bounce1 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-text-color tw-rounded-full tw-inline-block"></div>';
                _html += '<div class="bounce2 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-text-color tw-rounded-full tw-inline-block"></div>';
                _html += '<div class="bounce3 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-text-color tw-rounded-full tw-inline-block"></div>';
                _html += '</div>';
                _html += '</div>';
                _html += '</div>';
                _html += '<div style="display: none;" class="tw-flex cart_loading_mask tw-items-center tw-justify-center tw-bg-white tw-bg-opacity-30 tw-absolute tw-w-full tw-h-full tw-top-0 tw-left-0 tw-z-10">';
                _html += '<div class="spinner tw-my-0 tw-mx-auto tw-w-16 tw-text-center">';
                _html += '<div class="bounce1 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-text-color tw-rounded-full tw-inline-block"></div>';
                _html += '<div class="bounce2 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-text-color tw-rounded-full tw-inline-block"></div>';
                _html += '<div class="bounce3 tw-w-2 tw-h-2 lg:tw-w-3 lg:tw-h-3 tw-bg-text-color tw-rounded-full tw-inline-block"></div>';
                _html += '</div>';
                _html += '</div>';
                _html += '</div>';
                _html += `<div class="tw-sticky tw-z-dropdown tw-bottom-0 tw-border-0 tw-border-t tw-border-solid tw-border-light-border-color tw-bg-bg-color tw-py-5 tw-px-5" ${  window.CART_DRAWER_DATA.isIE ? 'style="position: fixed;"' : '' }>`;
                _html += '<div class="tw-mb-3">';
                _html += shipping_fee;
                _html += '</div>';
                _html += '<div class="coupon inside-coupon" style="display:block">';
                _html += '<div class="coupon-grid">';
                _html += '<div class="coupon-grid__input form-group">';
                _html += `<input name="coupon_code" id="coupon_id" placeholder="${  window.CART_DRAWER_MACRO_VALUE.cart_promoCode  }" class="coupon__input form-control inside-coupon-input ${hasError ? 'valueMissing':''}" value="${_coupon_code}" data-model data-custom=""/>`;
                _html += '</div>';
                _html += `<button class="btn coupon__apply-btn btn-checkout-primary coupon_apply">${  window.CART_DRAWER_MACRO_VALUE.all_apply  }</button>`;
                _html += '</div>';
                _html += `<div class="coupon__message ${code_message.length > 0 ? '': 'd-none'} ${hasError ? 'coupon__message_error':''}" data-model="state">${code_message}</div>`;
                _html += '</div>';
                _html += `<div class="tw-flex tw-justify-between tw-mb-3" style="display:${show_result8}">`;
                _html += `<div class="tw-text-title-color type-heading-font-family tw-text-sm tw-leading-1.4 tw-tracking-normal">${  window.CART_DRAWER_MACRO_VALUE.cart_moneyOff  }</div>`;
                _html += `<div class="notranslate">- <span class="tw-text-sm tw-leading-1.3 tw-tracking-normal money">${price_result8}</span></div>`;
                _html += '</div>';
                _html += `<div class="tw-flex tw-justify-between tw-mb-3" style="display:${show_result9}">`;
                _html += `<div class="tw-text-title-color type-heading-font-family tw-text-sm tw-leading-1.4 tw-tracking-normal">${  window.CART_DRAWER_MACRO_VALUE.cart_furtherDiscount  }</div>`;
                _html += `<div class="notranslate">- <span class="tw-text-sm tw-leading-1.3 tw-tracking-normal money">${price_result9}</span></div>`;
                _html += '</div>';
                _html += `<div class="tw-flex tw-justify-between tw-mb-3" style="display:${show_result10}">`;
                _html += `<div class="tw-text-title-color type-heading-font-family tw-text-sm tw-leading-1.4 tw-tracking-normal">${  window.CART_DRAWER_MACRO_VALUE.cart_couponSavings  }</div>`;
                _html += `<div class="notranslate">- <span class="tw-text-sm tw-leading-1.3 tw-tracking-normal money">${price_result10}</span></div>`;
                _html += '</div>';
                const deliverFee = cartObj.RealDeliveryFee;
                const paymentTotal = cartObj.PaymentTotal - cartObj.RealDeliveryFee - cartObj.Insurance;
                var format_result = formatPriceArr([deliverFee.toFixed(2), cartObj.OriginalAmount.toFixed(2), paymentTotal.toFixed(2)]);
                const PaymentAmount = formatPrice(window.CART_DRAWER_DATA.currencyRate, cartObj.PaymentAmount);
                _html += '<div class="tw-mb-3 tw-hidden plugin__bundle__cart__save"></div>';
                _html += '<div class="tw-flex tw-justify-between tw-mb-3">';
                _html += `<div class="tw-text-title-color type-heading-font-family tw-text-sm tw-leading-1.4 tw-tracking-normal">${  window.CART_DRAWER_MACRO_VALUE.checkout_total  }</div>`;
                _html += '<div class="tw-text-sm tw-leading-1.3 tw-tracking-normal">';
                _html += `<span class="tw-font-bold plugin__bundle__cart__total-price money" data-price="${cartObj.PaymentAmount}">${PaymentAmount}</span>`;
                _html += '</div>';
                _html += '</div>';
                _html += `<button href="javascript:;" data-track="checkout-submit" class="tw-outline-none ${  window.CART_DRAWER_DATA.globalConfig.general_style === "round" ? 'tw-rounded' : ''   } tw-cursor-pointer lg:hover:tw-opacity-75 lg:active:tw-opacity-75 tw-w-full tw-h-12.5 tw-text-btn-text-color tw-bg-btn-bg-color tw-border-none tw-text-sm tw-leading-none tw-tracking-normal ${  window.CART_DRAWER_DATA.globalConfig.type_button_same_with === "heading" ? 'type-heading-font-family' : 'type-text-font-family'  } tw-relative ${  window.CART_DRAWER_DATA.globalConfig.type_button_text_uppercase_on ? 'tw-uppercase' : ''  } cart__checkout">${  window.CART_DRAWER_MACRO_VALUE.all_checkout  }</button>`;
                _html += '</div></div>';
            }
            $('#atc-modal').html(_html);
            if(all_invalid){
                $(".cart__checkout").attr('disabled','disabled');
            }else{
                $(".cart__checkout").removeAttr("disabled");
            }
            $("input[name='coupon_code']").on("input", (e) => {
                $("input[name='coupon_code']").removeClass("valueMissing");
                $(".coupon__message").removeClass("coupon__message_error");
                $(".coupon__message").removeClass("d-none");
                $(".coupon__message").html('');
            }),
            $("input[name='coupon_code']").on("focus", (e) => {
                $(".coupon__message").hide();
            });
            $("input[name='coupon_code']").on("blur", (e) => {
                $(".coupon__message").show();
            });
            $(".coupon_apply").off("click").on("click", () =>{
                const _el = $("input[name='coupon_code']");
                const coupon_code = _el.val();
                if (coupon_code != "") {
                    var _tk = "";
                    _tk = getQueryVariable("tk");
                    _tk = _tk == false ? "" : _tk;
                    $.post(`/api/coupon/check${  _tk == "" ?  `?uid=${  window.uid}` : `?tk=${  _tk  }&uid=${  window.uid}`}`, {coupon_code}, (result) => {

                        $(document.body).trigger("event.track", {type: 2006, tit: (new Date().getTime())});
                        const res = JSON.parse(JSON.stringify(result));
                        if (res.no == 0) {
                            hasError = false;
                            couponObj = {};
                            $("input[name='coupon_code']").removeClass("valueMissing");
                            $(".coupon__message").removeClass("coupon__message_error");
                            $(".coupon__message").removeClass("d-none");
                            $(".coupon__message").html(`${  window.CART_DRAWER_MACRO_VALUE.checkout_discount_on  } &nbsp;<span id="coupon_discount_value" class="symbolAndPriceOfOrder" data-price="0"></span>`);
                            $.ajax({
                                type: 'GET',
                                dataType: 'json',
                                contentType: 'application/json; charset=utf-8',
                                url: `/cart/available?_=${  (new Date()).getTime()  }${_tk == "" ? "" : `&tk=${  _tk}`  }&uid=${  window.uid}`,
                                success (res) {

                                    $(document.body).trigger("event.track", {type: 2007, tit: (new Date().getTime())});
                                    if(res.data && res.data.AmountLimitTip.length > 0){
                                        $.toast.show({
                                            content: res.data.AmountLimitTip,
                                            type: "warning"
                                        });
                                    }
                                    cart.render(res.data);
                                }
                            });
                        } else if (res.no == 1 || res.no == 2) {
                            hasError = true;
                            couponObj.code = coupon_code;
                            $(".coupon__message").addClass("coupon__message_error");
                            $(".coupon__message").removeClass("d-none");
                            $("input[name='coupon_code']").addClass("valueMissing");
                            if(res.no == 1){
                                couponObj.msg = window.CART_DRAWER_MACRO_VALUE.checkout_discount_try_again;
                                $(".coupon__message").html(window.CART_DRAWER_MACRO_VALUE.checkout_discount_try_again);
                            }else{
                                couponObj.msg = window.CART_DRAWER_MACRO_VALUE.checkout_discount_sorry + formatPrice(window.CART_DRAWER_DATA.currencyRate, res.MinimumAmount);
                                $(".coupon__message").html(window.CART_DRAWER_MACRO_VALUE.checkout_discount_sorry + formatPrice(window.CART_DRAWER_DATA.currencyRate, res.MinimumAmount));
                            }
                            $.post(`/api/coupon/check${  _tk == "" ? "" : `?tk=${  _tk}`}`, {coupon_code: ""}, (result) => {
                                const res = JSON.parse(JSON.stringify(result));
                                let _tk = "";
                                _tk = getQueryVariable("tk");
                                _tk = _tk == false ? "" : _tk;
                                $.ajax({
                                    type: 'GET',
                                    dataType: 'json',
                                    contentType: 'application/json; charset=utf-8',
                                    url: `/cart/available?_=${  (new Date()).getTime()  }${_tk == "" ? "" : `&tk=${  _tk}`  }&uid=${  window.uid}`,
                                    success (res) {

                                        $(document.body).trigger("event.track", { type: 2008, tit: (new Date().getTime()) });

                                        if(res.data && res.data.AmountLimitTip.length > 0){
                                            $.toast.show({
                                                content: res.data.AmountLimitTip,
                                                type: "warning"
                                            });
                                        }

                                    }
                                });
                            });
                        }
                    });
                }else{
                    var _tk = "";
                    _tk = getQueryVariable("tk");
                    _tk = _tk == false ? "" : _tk;
                    $.post(`/api/coupon/check${  _tk == "" ?  `?uid=${  window.uid}` : `?tk=${  _tk  }&uid=${  window.uid}`}`, {coupon_code: ""}, (result) => {
                        const res = JSON.parse(result);
                        hasError = false;
                        couponObj = {};
                        let _tk = "";
                        _tk = getQueryVariable("tk");
                        _tk = _tk == false ? "" : _tk;
                        $.ajax({
                            type: 'GET',
                            dataType: 'json',
                            contentType: 'application/json; charset=utf-8',
                            url: `/api/cart/available?_=${  (new Date()).getTime()  }${_tk == "" ? "" : `&tk=${  _tk}`  }&uid=${  window.uid}`,
                            success (res) {

                                $(document.body).trigger("event.track", {type: 2009, tit: (new Date().getTime())});
                                if(res.data && res.data.AmountLimitTip.length > 0){
                                    $.toast.show({
                                        content: res.data.AmountLimitTip,
                                        type: "warning"
                                    });
                                }
                                cart.render(res.data);
                            }
                        });
                    });
                }
            });
            //$('#atc-modal').html(template('cart-art-tpl', Object.assign(cartObj, {
            //    discountPrice: discountPrice,
            //    initialValue: initialValue
            //})));
            //setTimeout(function () {
            //    $('.cart_progress-bar').css({
            //        width: $('.cart_progress-bar').data('width')
            //    })
            //}, 20)
            $('#cart_drawer_wrapper').removeClass('tw-hidden');
            setTimeout(() => {
                $("#atc-modal").removeClass('tw-translate-x-full tw-opacity-0');
            }, 50);
            //$(document).trigger('dj.common.cart.update'); // cart UI 变更触发的事件
        },
        bindEvents () {
            const $cart = $('#atc-modal');

            $cart.off('click.counter').on('click.counter', '.cart__item_enabled .cart__counter:not(.cart__counter_disabled)', function () {
                const $this = $(this);
                const $productItem = $this.parents('.cart__item');
                const $counterInput = $productItem.find('input[type="number"]');
                let quantity = $counterInput.val() * 1;
                const minNumber = parseInt($counterInput.attr('min'));
                const maxNumber = parseInt($counterInput.attr('max'));
                if (quantity == 1 && $this.attr('alt') == '-') {

                    $(document).trigger('updateCart', {
                        product_id: $productItem.attr('data-id'),
                        unique_id: $productItem.attr('data-uniqueid'),
                        id: $productItem.attr('data-cart-id'),
                        quantity: 0
                    });
                    return;
                }
                if ($this.attr('alt') === '+') {
                    quantity += 1;
                } else if ($this.attr('alt') === '-') {
                    quantity -= 1;
                }
                quantity = quantity < minNumber ? minNumber : quantity > maxNumber ? maxNumber : quantity;
                $counterInput.val(quantity);

                window.clearTimeout(cart.model.timeout);
                cart.model.timeout = window.setTimeout(() => {
                    $(document).trigger('updateCart', {
                        product_id: $productItem.attr('data-id'),
                        unique_id: $productItem.attr('data-uniqueid'),
                        id: $productItem.attr('data-cart-id'),
                        quantity
                    });
                }, 300);
            }).off('click.modal.show').on('click.modal.show', '.show-modal', function () {
                $('#cart-preview-image .preview-image').attr('src', $(this).attr('data-image'));
                $('#cart-preview-image').modal('show');
            }).off('click.modal.hide').on('click.modal.hide', '#cart-preview-image .hide-modal', () => {
                $('#cart-preview-image').modal('hide');
            }).off('click.remove').on('click.remove', '.remove-invalid-cart', function () {
                const $id = $(this).data('id');
                $(document).trigger('removeItem', {
                    item_id: $id
                });
            });

            $(document).off('dj.cart.refresh').on('dj.cart.refresh', $.debounce(() => {
                let _tk = "";
                _tk = getQueryVariable("tk");
                _tk = _tk == false ? "" : _tk;
                $.ajax({
                    type: 'GET',
                    dataType: 'json',
                    contentType: 'application/json; charset=utf-8',
                    url: `/api/cart/available?_=${  (new Date()).getTime()  }${_tk == "" ? "" : `&tk=${  _tk}`  }&uid=${  window.uid}`,
                    success (res) {

                        $(document.body).trigger("event.track", {type: 2010, tit: (new Date().getTime())});
                        if(res.data && res.data.AmountLimitTip.length > 0){
                            $.toast.show({
                                content: res.data.AmountLimitTip,
                                type: "warning"
                            });
                        }
                        if(_tk != ""){
                            $(".cart-href").attr("href", `/cart?tk=${  _tk}`);
                        }
                        cart.render(res.cart);
                    }
                });
            }, 50));

            $(document).off('dj.cart.postage.render').on('dj.cart.postage.render', (cartObj) => {
                let discountPrice = 0;
                Object.keys($.discountPrice || {}).map((i) => discountPrice += ($.discountPrice[i] - 0));
                const {total_price} = window.cartObj;
                const freeAmount = (0 - (total_price - discountPrice)).toFixed(2);
                let rate = (total_price - discountPrice) / 0;
                rate = rate > 1 ? 100 : rate * 100;
                const initialValue = $('.cart_progress-bar').data('width') || 0;
                $('.cart__free_shipping').html(window.template('cart-postage-art-tpl', {
                    rate,
                    freeAmount,
                    initialValue
                }));
                setTimeout(() => {
                    $('.cart_progress-bar').css({
                        width: $('.cart_progress-bar').data('width')
                    });
                }, 20);
            });

            $(document).off('updateCart').on('updateCart', (event, data) => {

                cart.update(data);
            });

            $(document).off('refreshCart').on('refreshCart', (event, data) => {

                cart.render(data);
            });
            $(document).off('removeItem').on('removeItem', (event, data) => {
                cart.remove(data); 
            });

            $cart.off('blur.qty', '.cart__item_enabled .cart__qty-input').on('blur.qty', '.cart__item_enabled .cart__qty-input', function () {
                const $this = $(this);
                const $productItem = $this.parents('.cart__item');
                let quantity = Math.max(parseInt($this.val(), 10) || 1, 1);
                const minNumber = $this.attr('min');
                const maxNumber = $this.attr('max');
                const product_id = $productItem.attr('data-id');
                const unique_id = $productItem.attr('data-uniqueid');
                const id = $productItem.attr('data-cart-id');

                quantity = quantity < minNumber ? minNumber : quantity > maxNumber ? maxNumber : quantity;
                if ($.cart.model.cartObj.OrderItems[$('.cart__item').index($productItem)].quantity != quantity) {
                    $('body').trigger('track', {
                        eventName: 'cart_input_quantity'
                    });
                    $(document).trigger('updateCart', {
                        product_id: $productItem.attr('data-id'),
                        unique_id: $productItem.attr('data-uniqueid'),
                        id: $productItem.attr('data-cart-id'),
                        quantity
                    });
                }
            });

            $cart.off('click.submit').on('click.submit', '.cart__checkout:not(.cart__checkout_disabled)', () => {
                $.loading.show({
                    selector: ".cart__checkout"
                });
                let _tk = "";
                _tk = getQueryVariable("tk");
                _tk = _tk == false ? "" : _tk;
                $.ajax({
                    headers: {
                        Accept: "application/json; charset=utf-8"
                    },
                    type: 'GET',
                    dataType: 'json',
                    url: `/api/cart/available?_=${  new Date().getTime()  }&Event=InitiateCheckout${  _tk == "" ? "" : `&tk=${  _tk}`  }&uid=${  window.uid}`,
                    success(res) {
                        $.loading.hide();

                        $(document.body).trigger("event.track", {type: 2011, tit: (new Date().getTime())});
                        if (res.no == 0) {
                            if(res.data && res.data.AmountLimitTip.length > 0){
                                $.toast.show({
                                    content: res.data.AmountLimitTip,
                                    type: "warning"
                                });
                                return;
                            }
                            const arr = res.data.OrderItems;
                            const items = [];
                            for (let i = 0; i < arr.length; i++) {
                                let sku = "";
                                let category = "";
                                if(arr[i].Product.SKUProperties){
                                    sku = arr[i].Product.SKUProperties[0].SKU;
                                }
                                if(arr[i].Product.Category){
                                    category = arr[i].Product.Category.Name;
                                }
                                items.push({
                                    "UniqueID" : arr[i].Product.UniqueID,
                                    "ProductSKU" : sku,
                                    "Name" : arr[i].Product.Name,
                                    "Category": category,
                                    "Quantity" : arr[i].Quantity,
                                    "SellingPrice" : arr[i].Price
                                });
                            }
                            pixelEventCount(4);
                            try{
                                AD_beginCheckout({
                                    Total: res.data.PaymentAmount,
                                    Currency: res.data.Currency,
                                    OrderItems:items, 
                                    ShippingFee: res.data.RealDeliveryFee, 
                                });
                            } catch(e) {
                                console.log("");
                            }

                            $(document.body).trigger("event.track", {type: 143});
                            setTimeout(() =>{
                                window.location.reload();
                                window.location.href = `/${  window.CART_DRAWER_DATA.siteID  }/checkouts/${  res.data.OrderToken}`;
                            },500);
                            $.loading.hide();
                        } else if (res.no == 1 && res.promotions == null) {
                            $.loading.hide();
                            $.toast.show({
                                content: window.CART_DRAWER_MACRO_VALUE.toast_giftSoldout,
                                type: 'error'
                            });
                        } else if (res.no == 1 && res.promotions != null) {
                            $.loading.hide();
                            $.toast.show({
                                content: window.CART_DRAWER_MACRO_VALUE.toast_giftOutofstock2,
                                type: 'error'
                            });
                        } else if ((res.no == 2) || (res.no == 3)) {
                            window.location.reload();
                        }
                    }
                });
            });

            $(document).off('scroll.cart').on('scroll.cart', $.throttle(() => {
                const isMobile = $(window).width() < window.breakpoint;
                const isHeaderFixed = $('.header__fixed').length;
                const headerBoxShadow = $('.header__fixed').css('box-shadow') == 'none' ? '' : $('.header__fixed').css('box-shadow');
                const offsetTop = $('.header').outerHeight();
                $('.cart_order_summary, .checkout__sticky_amount').css({
                    top: `${isMobile ? $('.header__fixed').length ? offsetTop : '0' : offsetTop  }px`,
                });
                $('.checkout__sticky_btn').css({
                    top: `${offsetTop + $('.checkout__sticky_amount').outerHeight()  }px`,
                });

                if ($(window).width() <= window.breakpoint) {
                    if ($(window).scrollTop() > offsetTop + $('.checkout__sticky_amount').outerHeight()) {
                        $('.checkout__sticky_btn').addClass('tw-shadow-5');
                        isHeaderFixed && $('.header__fixed').css('box-shadow', 'none');
                    } else {
                        $('.checkout__sticky_btn').removeClass('tw-shadow-5');
                        isHeaderFixed && $('.header__fixed').css('box-shadow', headerBoxShadow);
                    }
                }
            }, 10, 50));
        },
        update (reqParams) {
            $('.cart_loading_mask').show();
            const {product_id} = reqParams;
            const {quantity} = reqParams;
            const product = cart.model.cartObj.OrderItems.filter((item) => item.Product.ID == product_id)[0];
            if (product && product.Quantity == quantity) {
                cart.render(cart.model.cartObj); // reset
                return;
            }
            const oldData = JSON.parse(JSON.stringify(cart.model.cartObj));
            let _tk = "";
            _tk = getQueryVariable("tk");
            _tk = _tk == false ? "" : _tk;
            $.ajax({
                type: 'PUT',
                data: {
                    quantity: reqParams.quantity,
                    product_id: reqParams.product_id,
                    product_unique_id: reqParams.unique_id
                },
                dataType: 'json',
                url: `/api/updatecart?cur=${  window.CART_DRAWER_DATA.currency_code   }&desc=true${  _tk == "" ? "" : `&tk=${  _tk}`  }&uid=${  window.uid}`,
                success (ret) {

                    $(document.body).trigger("event.track", {type: 2012, tit: (new Date().getTime())});
                    cart.render(ret);

                    window.$(document).trigger('dj.common.cart.change', ret);
                    $(document.body).trigger('variant-switch-close');
                    $('.cart_loading_mask').hide();

                    $(document).trigger('scroll');
                    if(ret.AmountLimitTip.length > 0){
                        $.toast.show({
                            content: ret.AmountLimitTip,
                            type: "warning"
                        });
                    }
                    //$.toast.show({
                    //    type: 'success',
                    //    content: "Updated successfully"
                    //});
                },
                error (ret) {
                    cart.render(oldData);
                    ret.responseJSON &&
                    ret.responseJSON.errors &&
                    $.toast.show({
                        content: ret.responseJSON.errors[0] || 'Unknown error',
                        type: 'error'
                    });
                    $(document.body).trigger('variant-switch-close');
                    $('.cart_loading_mask').hide();

                    $(document).trigger('scroll');
                }
            });
        },
        remove(reqParams){
            $('.cart_loading_mask').show();
            const {item_id} = reqParams;
            const item = cart.model.cartObj.OrderItems.filter((item) => item.ID == item_id)[0];
            const oldData = JSON.parse(JSON.stringify(cart.model.cartObj));
            $.ajax({
                type: 'POST',
                data: {},
                dataType: 'json',
                url: `/api/removeinvalid?item_id=${  item_id  }&uid=${  window.uid}`,
                success (ret) {
                    $('.cart_loading_mask').hide();
                    const arr = cart.model.cartObj.OrderItems;
                    const items = [];
                    for (let i = 0; i < arr.length; i++) {
                        if(arr[i].ID != item_id){
                            items.push(arr[i]);
                        }
                    }
                    cart.model.cartObj.OrderItems = JSON.parse(JSON.stringify(items));
                    cart.render(cart.model.cartObj); // reset
                },
                error (ret) {
                    cart.render(oldData);
                    ret.responseJSON &&
                    ret.responseJSON.errors &&
                    $.toast.show({
                        content: ret.responseJSON.errors[0] || 'Unknown error',
                        type: 'error'
                    });
                    $(document.body).trigger('variant-switch-close');
                    $('.cart_loading_mask').hide();

                    $(document).trigger('scroll');
                }
            });
        }
    };

    $.cart = cart;
    let overflow = '';
    $(document).off("cart-drawer dj.addToCart").on("cart-drawer dj.addToCart", $.throttle((e, options) => {
        if (options && options.source == "buy_now") return;
        if (options && options.process == 'to_toast') {
            $.toast.show({
                content: window.SHOP_PARAMS.product_lang.added_to_cart_successfully,
                type: 'success'
            });

            $(document.body).trigger("event.track", {type: 137});
            return;
        } if (options && options.process == 'to_cart') {

            $(document.body).trigger("event.track", {type: 137});
            window.safeHref = `/cart${  _tk == "" ? "" : `?tk=${  _tk}`}`;
            return;
        }
        $("#cart_drawer_wrapper").addClass('tw-hidden');
        var _tk = "";
        _tk = getQueryVariable("tk");
        _tk = _tk == false ? "" : _tk;
        $.ajax({
            type: 'GET',
            dataType: 'json',
            contentType: 'application/json; charset=utf-8',
            url: `/api/cart/available?_=${  (new Date()).getTime()  }${_tk == "" ? "" : `&tk=${  _tk}`  }&uid=${  window.uid}`,
            success (e) {

                $(document.body).trigger("event.track", {type: 2013, tit: (new Date().getTime())});
                if(e.data && e.data.AmountLimitTip.length > 0){
                    $.toast.show({
                        content: e.data.AmountLimitTip,
                        type: "warning"
                    });
                }
                cart.init((window.cartObj = (e && e.data) || {}));
                overflow = $('body').css('overflow');
                $('body').css('overflow', 'hidden');
            }
        });
    }, 100, 100)).off("click.cart_close").on("click.cart_close", ".cart_drawer-close, .cart_drawer_mask", () => {
        $.loading.hide();
        $("#atc-modal").addClass('tw-translate-x-full tw-opacity-0');
        setTimeout(() => {
            $("#cart_drawer_wrapper").addClass('tw-hidden');
            $('body').css('overflow', overflow);
            $("#atc-modal").empty();
        }, 250);
    });
});
