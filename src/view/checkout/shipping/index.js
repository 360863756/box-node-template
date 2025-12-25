/* eslint-disable prefer-destructuring */
/* eslint-disable vars-on-top */
/* eslint-disable prefer-arrow-callback */
/* eslint-disable no-var */
import $ from 'jquery';
import { formatPrice } from "@/util/util";
import * as libphonenumber from "libphonenumber-js";
import tippy from "tippy.js";
import "@/util/jqueryEx";
import "@/assets/css/checkout_set.css";
import "@/assets/css/iconfont.css";
import "../information/index.css";
import "@/util/countries_v1";

window.libphonenumber = libphonenumber;
const { siteSettings, order, SHOP_PARAMS, currency, macroValue } = window;
SHOP_PARAMS.lang.have_been_applied = order.CouponDiscountValue ? `${macroValue.checkout_discount_on} <span class="symbolAndPriceOfOrder" data-price="0">${formatPrice(currency, order.CouponDiscountValue)}</span>` : '';

console.log(siteSettings);

try {
    var $mask = document.getElementById("loading-mask");
    $mask.classList.add("shown");
    setTimeout(function () {
        $mask.parentNode.removeChild($mask);
    }, 200);
} catch (e) { }

function loadEagle() {
    var str1 = '<script src="/pubassets/static/43acec9d-bf5d-48d7-8245-771b50f64859/eagle.js"></script>';
    str1 = str1.split('src="')[1].split('">')[0];
    var s1 = document.createElement("script");
    s1.src = `${str1}?v=1`;
    s1.setAttribute("onload", "window.dispatchEvent(new CustomEvent('libloaded'))");
    return document.body.appendChild(s1);
}
window.addEventListener("DOMContentLoaded", function () {
    loadEagle();
}, false);

function refreshAmount(obj) {
    var coupon_data = obj.Coupon;
    var discount_val = obj.DiscountValue;
    var discount_coupon = obj.CouponDiscountValue;
    var Insurance = obj.Insurance;
    localStorage.removeItem('Insurance');
    if (Insurance == null) {
        localStorage.setItem('Insurance', false);
    } else {
        $('.insurance-row .checkout__prices-table-value').html(formatPrice(currency, Insurance));
    }
    $(".checkout__prices-table-total").html(formatPrice(currency, obj.PaymentTotal));
    $(".checkout-order__price").html(formatPrice(currency, obj.PaymentTotal));
    if (obj.UsedFastExpress == true) {
        $(".shipping-row .checkout__prices-table-value").html(`+ ${formatPrice(currency, obj.DeliveryMethod.AdditionalShippingFee + obj.DeliveryMethod.Price)}`);
    } else {
        $(".shipping-row .checkout__prices-table-value").html(`+ ${formatPrice(currency, obj.BasicDeliveryFee)}`);
    }
    if (obj.RealDeliveryFee == 0) {
        $(".free-row").addClass("d-none");
        $(".shipping-row").addClass("d-none");
    } else {
        $(".free-row").addClass("d-none");
        $(".shipping-row").removeClass("d-none");
        $(".shipping-row .checkout__prices-table-value").html(`+ ${formatPrice(currency, obj.RealDeliveryFee)}`);
    }

    if (discount_val >= 0.001 || obj.CouponDiscountValue >= 0.001) {
        $("input[name='coupon_code']").val(coupon_data.Code);
        window.MODEL.state.discount_code_temp = coupon_data.Code;
        if (obj.CouponDiscountValue >= 0.001) {
            window.MODEL.state.discount_code_message = macroValue.checkout_discount_on;
        } `${+ ' <span class="symbolAndPriceOfOrder" data-price="0">' + formatPrice(currency, obj.CouponDiscountValue)}</span>`;
        $(".symbolAndPriceOfOrder").text(formatPrice(currency, obj.CouponDiscountValue));
        $(".symbolAndPriceOfOrder").attr("data-price", obj.CouponDiscountValue);
    } else {
        window.MODEL.state.discount_code_temp = "";
        window.MODEL.state.discount_code_message = "";
    }
    if (obj.GlobalDiscountValue) {
        $(".global-row").css("display", "table-row");
        $(".global-row .checkout__prices-table-value").html(`- ${formatPrice(currency, obj.GlobalDiscountValue)}`);
    } else {
        $(".global-row").css("display", "none");
        $(".global-row .checkout__prices-table-value").html("");
    }
    if (obj.BundleDiscountValue) {
        $(".further-row").css("display", "table-row");
        $(".further-row .checkout__prices-table-value").html(`- ${formatPrice(currency, obj.BundleDiscountValue)}`);
    } else {
        $(".further-row").css("display", "none");
        $(".further-row .checkout__prices-table-value").html("");
    }
    if (obj.CouponDiscountValue) {
        $(".coupon-row").css("display", "table-row");
        $(".coupon-row .checkout__prices-table-value").html(`- ${formatPrice(currency, obj.CouponDiscountValue)}`);
    } else {
        $(".coupon-row").css("display", "none");
        $(".coupon-row .checkout__prices-table-value").html("");
    }
}

function changeShippingLine(data) {
    $.loading.show();
    $.ajax({
        url: '/api/checkout/shipping-lines',
        type: 'PUT',
        data: {
            order_token: order.OrderToken,
            delivery_id: data
        },
        headers: {
            Accept: "application/json; charset=utf-8"
        },
        "content-type": "application/x-www-form-urlencoded",
        success(res) {
            $.loading.hide();
            if (res.no == 0) {
                refreshAmount(res.data || {});
            } else {
                $.toast.show({
                    content: res.data,
                    type: "error"
                });
            }
        }
    });
}

try {
    $(function () {
        var isIOSInstagram = navigator.userAgent.match(/instagram/i) && /iPad|iPhone|iPod/.test(navigator.userAgent);
        if (isIOSInstagram) {
            window.addEventListener('scroll', function () {
                if ($('.header__wrapper').css('position') === 'fixed') {
                    $('.header__wrapper').addClass('fixed');
                } else {
                    $('.header__wrapper').removeClass('fixed');
                }
            });
            $('head').append('<style>@media(max-width: 320.02px) {#atc-modal .modal-content {padding:40px 0;} .header__wrapper.fixed { padding-top: 40px; }}</style>');
        }


        if ($._data(document)) {
            var h = $._data(document)?.events?.click?.filter(function (n) { return n.handler.toString().indexOf("dj.common.product.select") !== -1; });
            h?.length && $(document).off("click", h[0].handler);
        }
        $(document).on("click", "[data-product-id]:not(.modal)", function (event) {
            var id = $(event.target).data('product-id');
            if (!id) return;
            var url = $(event.target).data('product-url');
            var variantsId = $(event.target).data('product-variants-id');
            var variants = $(event.target).data('product-variants');
            var product = $(event.target).data('product'); $(document).trigger('dj.common.product.select', { id, url, variantsId, variants, product });
            event.stopPropagation();
            event.preventDefault();
        });
    });

    document.addEventListener('lazyloaded', function (e) {
        var target = e.target;
        if (!e.target || !e.target.classList.contains("sep-lazyload") || !e.target.currentSrc) return;
        var m = target.currentSrc.match(/_(\d+)\./);
        if (!m || !m[1] || target.getAttribute("width")) return;
        var img = document.createElement("img");
        img.onload = function () { target.setAttribute('width', Math.min(this.naturalWidth, m[1])); };
        img.src = target.currentSrc;

    });

} catch (e) { }


window.startTime = new Date().getTime();
$(function () {
    $(document.body).trigger("event.track", { type: 7, uid: order.UID });
    $(document.body).trigger("event.track", { type: 106, uid: order.UID });
    window.onbeforeunload = function () {
        $(document.body).trigger("event.track", { type: 113, uid: order.UID });

    };
    if (window.name == "isReload") {
        $(document.body).trigger("event.track", { type: 116, uid: order.UID });
    }
    if (window.performance.navigation.type == 2) {
        window.location.reload();
    }
    var PaymentAmount = Number(order.PaymentAmount);
    var Price = Number(order.DeliveryMethod.Price);
    var FastDeliveryPrice = Number(order.DeliveryMethod.FastDeliveryPrice);
    var AwayFromFreeShipping = Number(order.DeliveryMethod.FreeShippingOver);
    var initPostage = Number(order.DeliveryMethod.Price);

    tippy('#tipTaxButton', {
        content: "{{get_tax_tip}}",
    });

    var btnEl = document.querySelector(".checkout-footer__btn");
    btnEl && btnEl.addEventListener("click", function () {
        if ($(".shipping-product-item").length === 0) {
            $(document.body).trigger("event.track", { type: 18, data: "Shipping Page product-item IS NULL" });
            $.loading.hide();
            return;
        }
        var endTime = new Date().getTime();
        var time = (endTime - window.startTime) / 1000;
        $(document.body).trigger("event.track", { type: 20, data: `Time:${time}`, uid: order.UID });
        $(document.body).trigger("event.track", { type: 114, uid: order.UID });
        $.loading.show();
        $.ajax({
            url: '/api/checkout/shipping-lines',
            type: 'PUT',
            data: {
                order_token: order.OrderToken,
                delivery_id: $("input[name='shipping_line']:checked").val(),
                next: true
            },
            headers: {
                Accept: "application/json; charset=utf-8"
            },
            "content-type": "application/x-www-form-urlencoded",
            success(res) {
                if (res.no == 0) {
                    $(document.body).trigger("event.track", { type: 115, ltm: time, uid: order.UID });
                    setTimeout(function () {
                        const { payDomain } = siteSettings;
                        if (payDomain) {
                            var url = "/api/checkout/order/create?";
                            var par = "";
                            if (payDomain.paypal) {
                                par += `StI=${payDomain.paypal.ID}&`;
                            }
                            if (payDomain.airwallex) {
                                par += `StH=${payDomain.airwallex.ID}&`;
                            } else if (payDomain.stripe) {
                                par += `StM=${payDomain.stripe.ID}&`;
                            }

                            $.ajax({
                                method: "POST",
                                url: `${url + par}Action=PAY_NOW&LandingPage=NO_PREFERENCE&Event=AddPaymentInfo&order_token=${order.OrderToken}`,
                                contentType: "application/json; charset=utf-8",
                                dataType: "json",
                                success(r) {
                                    if (r.no !== 0) {
                                        $.loading.hide();
                                        if (r.no === 2) {
                                            $.toast.show({
                                                content: window.authorizeError,
                                                type: "error"
                                            });
                                            $(document.body).trigger("event.track", { type: 18, data: window.authorizeError, uid: order.UID });
                                            $(document.body).trigger("event.track", { type: 120, uid: order.UID });
                                        } else {
                                            $.toast.show({
                                                content: r.data,
                                                type: "error"
                                            });
                                            $(document.body).trigger("event.track", { type: 18, data: `authorize:${r.data}`, uid: order.UID });
                                            $(document.body).trigger("event.track", { type: 120, uid: order.UID });
                                        }
                                        return;
                                    }
                                    $.loading.hide();
                                    window.location.href = `/${siteSettings.siteID}/checkouts/${order.OrderToken}?step=payment_method`;
                                }
                            });
                        } else {
                            $(document.body).trigger("event.track", { type: 12, data: "get_multipaypal_domain IS NULL", uid: order.UID });
                            $(document.body).trigger("event.track", { type: 120, uid: order.UID });
                        }
                    }, 100);
                } else {
                    $(document.body).trigger("event.track", { type: 18, data: `shipping-lines:${res.data}`, uid: order.UID });
                    $(document.body).trigger("event.track", { type: 120, uid: order.UID });
                    $.loading.hide();
                    $.toast.show({
                        content: res.data,
                        type: "error"
                    });
                }
            }
        });

    });
    var deliveryMethodID = order.NewDeliveryMethodID;
    var shippingInfo = siteSettings.deliveries;
    var html = "";
    var ischecked = false;
    for (var i = 0; i < shippingInfo.length; i++) {
        html += `<li class="checkout-shipping-line__wrap checkout-shipping-${shippingInfo[i].ID}">`;
        html += `<input style="display: none" value="${shippingInfo[i].ID}" type="radio" id="express_shipping${shippingInfo[i].ID}" name="shipping_line" class="checkout-shipping-line__radio"`;
        if (shippingInfo[i].ID == deliveryMethodID) {
            ischecked = true;
            html += " checked ";
        }
        html += shippingInfo[i].ID == deliveryMethodID;
        html += '>';
        html += `<label for="express_shipping${shippingInfo[i].ID}" class="checkout-shipping-line__item" data-id="express_shipping">`;
        html += '<div class="checkout-shipping-line__basic">';
        html += `<span class="checkout-shipping-line__item-name ">${shippingInfo[i].Name}</span>`;
        if (shippingInfo[i].CurrenctPrice) {
            html += `<span class="checkout-shipping-line__item-amount money checkout-shipping-line__item-standard">${formatPrice(currency, shippingInfo[i].CurrenctPrice)}</span>`;
        } else {
            html += `<span class="checkout-shipping-line__item-amount money  checkout-shipping-line__item-free">${macroValue.all_free}</span>`;
        }
        html += '<i class="iconfont icon-selected checkout-shipping-line__item-icon"></i>';
        html += '<i class="unchecked-icon"></i>';
        html += '</div>';
        html += '</label>';
        html += '</li>';
    }
    $(".checkout-shipping-line__grid").html(html);

    function changeShipping(data) {
        if (Object.prototype.toString.call(data) === '[object Array]' && data.length) {
            for (var i = 0; i < data.length; i++) {
                if (data[i].CurrenctPrice) {
                    $(`.checkout-shipping-${shippingInfo[i].ID} .checkout-shipping-line__item-amount`).removeClass("checkout-shipping-line__item-free").addClass("checkout-shipping-line__item-standard").html(formatPrice(currency, data[i].CurrenctPrice));
                } else {
                    $(`.checkout-shipping-${shippingInfo[i].ID} .checkout-shipping-line__item-amount`).removeClass("checkout-shipping-line__item-standard").addClass("checkout-shipping-line__item-free").html(macroValue.all_free);
                }
            }
        }
    }
    if (document.referrer.indexOf("step=payment_method") === -1 && !ischecked) {
        $("input[name='shipping_line']").eq(0).prop("checked", true);
    }
    if (!ischecked) {
        $($("input[name='shipping_line']")[0]).attr("checked", "");
        changeShippingLine(shippingInfo[0].ID);
    }

    $('input[type=radio][name=shipping_line]').change(function () {
        changeShippingLine(this.value);
    });
    $(".coupon__apply-btn").click(function (e) {
        var $target = $(e.target);
        var _el = $("input[name='coupon_code']");
        var coupon_code = _el.val();
        if (coupon_code != "") {
            $.post("/api/coupon/check", { order_token: order.OrderToken, coupon_code, no_shipping: true }, function (result) {
                var res = {};
                try {
                    res = JSON.parse(result);
                } catch (e) {
                    res = JSON.parse(JSON.stringify(result));
                }
                if (res.no == 0) {
                    $(".coupon__close").removeClass("d-none");
                    couponBtnSuccess();
                    refreshAmount(res.data || {});
                    res.deliveries && changeShipping(res.deliveries);
                } else if (res.no == 1) {
                    couponBtnError(res);
                    $.post("/api/coupon/check", { order_token: order.OrderToken, coupon_code: "", no_shipping: true }, function (result) {
                        if (result.no === 0) {
                            var res = {};
                            try {
                                res = JSON.parse(result);
                            } catch (e) {
                                res = JSON.parse(JSON.stringify(result));
                            }
                            refreshAmount(res.data || {});
                            res.deliveries && changeShipping(res.deliveries);
                        }
                    });
                } else if (res.no == 2) {
                    couponBtnError(res);
                }
            });
        } else {
            $.post("/api/coupon/check", { order_token: order.OrderToken, coupon_code: "", no_shipping: true }, function (result) {
                var res = {};
                try {
                    res = JSON.parse(result);
                } catch (e) {
                    res = JSON.parse(JSON.stringify(result));
                }
                $(".coupon__close").addClass("d-none");
                refreshAmount(res.data || {});
                res.deliveries && changeShipping(res.deliveries);
            });
        }
    });
    $(".coupon__close").click(function () {
        $.post("/api/coupon/check", { order_token: order.OrderToken, coupon_code: "", no_shipping: true }, function (result) {
            var res = {};
            try {
                res = JSON.parse(result);
            } catch (e) {
                res = JSON.parse(JSON.stringify(result));
            }
            $("input[name='coupon_code']").removeClass("has-content");
            $("input[name='coupon_code']").removeAttr("disabled");
            $("input[name='coupon_code']").val('');
            $(".coupon__apply-btn").removeAttr("disabled");
            $(".coupon__close").addClass("d-none");
            $(".coupon__message").addClass("d-none");
            window.ORDER.discount_code = '';
            refreshAmount(res.data || {});
            res.deliveries && changeShipping(res.deliveries);
        });
    });
    function couponBtnSuccess() {
        $("input[name='coupon_code']").removeClass("valueMissing");
        $(".coupon__message").removeClass("coupon__message_error");
        $(".coupon__message").removeClass("d-none");
        $(".coupon__message").html(`${macroValue.checkout_discount_on} <span class="symbolAndPriceOfOrder" data-price="0"></span>`);
    }
    function couponBtnError(couponInfo) {
        $(".coupon__message").addClass("coupon__message_error");
        $(".coupon__message").removeClass("d-none");
        $("input[name='coupon_code']").addClass("valueMissing");
        if (couponInfo.no == 2) {
            if (couponInfo.type === 0) {
                $(".coupon__message").html(`${macroValue.checkout_discount_sorry} ${transferToTwoDecimal(couponInfo.MinimumAmount, true)}`);
            } else if (couponInfo.type === 2) {
                if (couponInfo.errType === 1) {
                    $(".coupon__message").html(macroValue.checkout_discount_try_again);
                } else {
                    $(".coupon__message").html(macroValue.BLK_coupon_error.replace("**product_quantity**", Number(couponInfo.MinimumAmount).toFixed(0)));
                }
            } else {
                $(".coupon__message").html(macroValue.checkout_discount_try_again);
            }
        } else if (couponInfo.no == 1) {
            $(".coupon__message").html(macroValue.checkout_discount_try_again);
        } else {
            $(".coupon__message").html(macroValue.checkout_discount_sorry + transferToTwoDecimal(couponInfo.MinimumAmount, true));
        }
    }


    function Pixel_Count(type, country, val) {
        query = "EventName=";
        query += (type == 1 ? "PageView" : type == 2 ? "AddToCart" : type == 3 ? "AddPaymentInfo" : type == 4 ? "InitiateCheckout" : "Purchase");
        if (type == 5) {
            query += `&DeliveryCountry=${country}&Value=${val}`;
        }
        $.ajax({
            headers: {
                Accept: "application/json; charset=utf-8",
                "Content-Type": "application/json; charset=utf-8",
                "Access-Control-Allow-Origin": "*"
            },
            type: 'get',
            url: `/tracking/pixel?${query}`,
        });
    }

    function transferToTwoDecimal(param, isOrder) {
        var currencyCode = isOrder ? CURRENCY_ORDER_CODE : CURRENCY_CODE;
        var specialCountry = ["JPY"];
        if (specialCountry.indexOf(currencyCode) >= 0) {
            return parseInt(Number(param)).toString();
        }
        return Number(param).toFixed(2).toString();
    }
});
