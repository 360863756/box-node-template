/* eslint-disable prefer-arrow-callback */
/* eslint-disable vars-on-top */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-var */
import $ from 'jquery';
import { receiveMessage } from "@/util/receiveMessage";
import { formatPrice } from "@/util/util";
import tippy from "tippy.js";
import "@/util/jqueryEx";
import "@/assets/css/checkout_set.css";
import "@/assets/css/iconfont.css";
import "../information/index.css";
import "./index.css";
import "@/util/countries_v1";

const { order, SHOP_PARAMS, currency, macroValue, siteSettings } = window;
SHOP_PARAMS.lang.have_been_applied = order.CouponDiscountValue ? `${macroValue.checkout_discount_on} <span class="symbolAndPriceOfOrder" data-price="0">${formatPrice(currency, order.CouponDiscountValue)}</span>` : '';

try {
    var $mask = document.getElementById("loading-mask");
    $mask.classList.add("shown");
    setTimeout(function () {
        $mask.parentNode.removeChild($mask);
    }, 200);
} catch (e) { }
window.addEventListener('message', receiveMessage, false);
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



$(function () {
    $($(".payment-method__item")[0]).addClass("payment-method__item_selected");
    const payName = $($(".payment-method__item")[0]).data('name');
    $(`.iframe-view_${payName}`).removeClass('d-none');
    if ($("#iFrameq").length) $("#iFrameq").removeClass("d-none");
    $("#iFrames").length || $("#iFrameq").length || ($("#iFrame").removeClass("d-none") && $(".paypal_creditcard_support").css("display", ""));
});
window.onload = function () {
    $('#ph-tip .btn').click(function (e) {
        e.stopPropagation();
        $('#ph-tip').css('display', 'none');
    });
    const { payDomain } = siteSettings;
    var funShow = function () {
        if (document.body.clientWidth <= 768) {
            $('#ph-tip').css('display', 'flex');
        } else {
            $('#pc-tip').show();
        }
    };

    if (payDomain.paypal) {
        $('#paypal-help').show();
    }

    $('#paypal-help').hover(funShow, function () {
        if (document.body.clientWidth <= 768) {
            $('#ph-tip').css('display', 'none');
        } else {
            $('#pc-tip').hide();
        }
    });
    $('#paypal-help').click(funShow);
    $('.payment-method__item').click(function () {
        var index = $('.payment-method__item').index($(this));
        if (index == 0) {
            $('#paypal-help').show();
            $('.payment-method__item .text-2').hide();
        } else {
            $('#paypal-help').hide();
            $('.payment-method__item .text-2').show();
        }
    });
};



document.addEventListener('lazyloaded', function (e) {
    var target = e.target;
    if (!e.target || !e.target.classList.contains("sep-lazyload") || !e.target.currentSrc) return;
    var m = target.currentSrc.match(/_(\d+)\./);
    if (!m || !m[1] || target.getAttribute("width")) return;
    var img = document.createElement("img");
    img.onload = function () { target.setAttribute('width', Math.min(this.naturalWidth, m[1])); };
    img.src = target.currentSrc;
});



window.startTime = new Date().getTime();

var IframeOnClick = {
    resolution: 200,
    iframes: [],
    interval: null,
    Iframe() {
        this.element = arguments[0];
        this.cb = arguments[1];
        this.hasTracked = false;
    },
    track(element, cb) {
        this.iframes.push(new this.Iframe(element, cb));
        if (!this.interval) {
            var _this = this;
            this.interval = setInterval(function () { _this.checkClick(); }, this.resolution);
        }
    },
    checkClick() {
        if (document.activeElement) {
            var activeElement = document.activeElement;
            for (var i in this.iframes) {
                if (activeElement === this.iframes[i].element) { // user is in this Iframe
                    if (this.iframes[i].hasTracked == false) {
                        this.iframes[i].cb.apply(window, []);
                        this.iframes[i].hasTracked = true;
                    }
                } else {
                    this.iframes[i].hasTracked = false;
                }
            }
        }
    }
};
var _iframe = document.getElementById("iFrame");
var _iframes = document.getElementById("iFrames");
if (_iframe) {
    _iframe.onload = function () {
        $(document.body).trigger("event.track", { type: 2001, uid: order.UID, dm: btoa(document.location.origin), tit: (new Date().getTime()) });
    };
}
if (_iframes) {
    _iframes.onload = function () {
        $(document.body).trigger("event.track", { type: 2001, uid: order.UID, dm: btoa(document.location.origin), tit: (new Date().getTime()) });
    };
}

$(function () {
    $(document.body).trigger("event.track", { type: 2000, uid: order.UID, dm: btoa(document.location.origin), tit: (new Date().getTime()) });
    setInterval(function () {
        $(document.body).trigger("event.track", { type: 1999, uid: order.UID, dm: btoa(document.location.origin), tit: (new Date().getTime()) });
        $.ajax({
            headers: {
                Accept: "application/json; charset=utf-8",
                "Content-Type": "application/json; charset=utf-8",
                "Access-Control-Allow-Origin": "*"
            },
            type: 'POST',
            url: `/api/ping?oid=${order.OrderID}`,
        });
    }, 5000);
    $(document.body).trigger("event.track", { type: 8, uid: order.UID });
    window.onbeforeunload = function (e) {
        $(document.body).trigger("event.track", { type: 117, uid: order.UID });

    };
    if (window.name == "isReload") {
        $(document.body).trigger("event.track", { type: 122, uid: order.UID });
    }
    $(document.body).trigger("event.track", { type: 107, uid: order.UID });
    $(".payment-method__item").click(function () {
        if ($(this).hasClass("payment-method__item_selected")) {
            return;
        }
        $(".payment-method__item.payment-method__item_selected").removeClass("payment-method__item_selected");
        $(this).addClass("payment-method__item_selected");
        var channel = $(this).data("channel");
        if (channel == "paypal") {
            $(".iframe-view_paypal").removeClass("d-none");
            $(".iframe-view_stripe").addClass("d-none");
            $(".iframe-view_square").addClass("d-none");
            $(".iframe-view_airwallex").addClass("d-none");
            $(document.body).trigger("event.track", { type: 2028, uid: order.UID, tit: (new Date().getTime()) });
        } else if (channel == "stripe") {
            $(".iframe-view_paypal").addClass("d-none");
            $(".iframe-view_stripe").removeClass("d-none");
            $(".iframe-view_square").addClass("d-none");
            $(".iframe-view_airwallex").addClass("d-none");
            $(document.body).trigger("event.track", { type: 2029, uid: order.UID, tit: (new Date().getTime()) });
        } else if (channel == "square") {
            $(".iframe-view_paypal").addClass("d-none");
            $(".iframe-view_stripe").addClass("d-none");
            $(".iframe-view_airwallex").addClass("d-none");
            $(".iframe-view_square").removeClass("d-none");
            $(document.body).trigger("event.track", { type: 2030, uid: order.UID, tit: (new Date().getTime()) });
        } else if (channel == "airwallex") {
            $(".iframe-view_paypal").addClass("d-none");
            $(".iframe-view_stripe").addClass("d-none");
            $(".iframe-view_square").addClass("d-none");
            $(".iframe-view_airwallex").removeClass("d-none");
        }
    });


    var PaymentAmount = Number(order.PaymentAmount);
    var AwayFromFreeShipping = Number(order.DeliveryMethod.FreeShippingOver);
    var initPostage = Number(order.DeliveryMethod.Price);

    if (PaymentAmount == 0) {
        $('.fast-delivery-fee').html(formatPrice(Number(order.DeliveryMethod.AdditionalShippingFee) + Number(order.DeliveryMethod.Price), true));
    } else if ((PaymentAmount > 0) && (PaymentAmount + 0.001 <= AwayFromFreeShipping)) {
        AwayFromFreeShipping = Math.ceil((AwayFromFreeShipping - PaymentAmount));
        $(".checkout-shipping-line__item-standard").text(formatPrice(initPostage, true));
        $(".checkout-shipping-line__item-standard").removeClass("d-none");
        $(".checkout-shipping-line__item-free").addClass("d-none");
        $('.fast-delivery-fee').html(formatPrice(Number(order.DeliveryMethod.AdditionalShippingFee) + Number(order.DeliveryMethod.Price), true));
        $('.free-row').css("display", "none");
    } else {
        $(".checkout-shipping-line__item-free").removeClass("d-none");
        $(".checkout-shipping-line__item-standard").addClass("d-none");
        $('.fast-delivery-fee').html(formatPrice(Number(order.DeliveryMethod.AdditionalShippingFee), true));
        $('.free-row').css("display", "table-row");
    }

    tippy('#tipTaxButton', {
        content: "{{get_tax_tip}}",
    });
    $(".coupon__apply-btn").click(function (e) {
        var $target = $(e.target);
        var _el = $("input[name='coupon_code']");
        var coupon_code = _el.val();
        if (coupon_code != "") {
            $.post("/api/coupon/check", { order_token: order.OrderToken, coupon_code, no_shipping: true }, function (result) {
                $(document.body).trigger("event.track", { type: 2031, uid: order.UID, tit: (new Date().getTime()) });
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
                } else if (res.no == 1) {
                    couponBtnError(1, "");
                    $.post("/api/coupon/check", { order_token: order.OrderToken, coupon_code: "", no_shipping: true }, function (result) {
                        var res = {};
                        try {
                            res = JSON.parse(result);
                        } catch (e) {
                            res = JSON.parse(JSON.stringify(result));
                        }
                        refreshAmount(res.data || {});
                    });
                } else if (res.no == 2) {
                    couponBtnError(2, res.MinimumAmount);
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
            });
        }
    });
    $(".coupon__close").click(function () {
        $.post("/api/coupon/check", { order_token: order.OrderToken, coupon_code: "", no_shipping: true }, function (result) {
            $(document.body).trigger("event.track", { type: 2032, uid: order.UID, tit: (new Date().getTime()) });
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
        });
    });
    function couponBtnSuccess() {
        $("input[name='coupon_code']").removeClass("valueMissing");
        $(".coupon__message").removeClass("coupon__message_error");
        $(".coupon__message").removeClass("d-none");
        $(".coupon__message").html(`${macroValue.checkout_discount_on} <span class="symbolAndPriceOfOrder" data-price="0"></span>`);
    }
    function couponBtnError(type, amount) {
        $(".coupon__message").addClass("coupon__message_error");
        $(".coupon__message").removeClass("d-none");
        $("input[name='coupon_code']").addClass("valueMissing");
        if (type == 1) {
            $(".coupon__message").html(macroValue.checkout_discount_try_again);
        } else {
            $(".coupon__message").html(macroValue.checkout_discount_sorry + transferToTwoDecimal(amount, true));
        }
    }
    function refreshAmount(obj) {
        var coupon_data = obj.Coupon;
        var discount_val = obj.DiscountValue;
        var discount_coupon = obj.CouponDiscountValue;
        var Insurance = obj.Insurance;
        localStorage.removeItem('Insurance');
        if (Insurance == null) {
            localStorage.setItem('Insurance', false);
        } else {
            $('.insurance-row .checkout__prices-table-value').html(formatPrice(Insurance, true));
        }
        $(".checkout__prices-table-total").html(formatPrice(obj.PaymentTotal, true));
        $(".checkout-order__price").html(formatPrice(obj.PaymentTotal, true));
        if (obj.UsedFastExpress == true) {
            $(".shipping-row .checkout__prices-table-value").html(formatPrice(obj.DeliveryMethod.AdditionalShippingFee + obj.DeliveryMethod.Price, true));
        } else {
            $(".shipping-row .checkout__prices-table-value").html(formatPrice(obj.BasicDeliveryFee, true));
        }

        if (discount_val >= 0.001 || obj.CouponDiscountValue >= 0.001) {
            $("input[name='coupon_code']").val(coupon_data.Code);
            window.MODEL.state.discount_code_temp = coupon_data.Code;
            if (obj.CouponDiscountValue >= 0.001) {
                window.MODEL.state.discount_code_message = `${macroValue.checkout_discount_on} <span class="symbolAndPriceOfOrder" data-price="0">${formatPrice( window.currency, obj.CouponDiscountValue)}</span>`;
                $(".symbolAndPriceOfOrder").text(formatPrice( window.currency, obj.CouponDiscountValue));
                $(".symbolAndPriceOfOrder").attr("data-price", obj.CouponDiscountValue);
            }
        } else {
            window.MODEL.state.discount_code_temp = "";
            window.MODEL.state.discount_code_message = "";
        }
        if (obj.GlobalDiscountValue) {
            $(".global-row").css("display", "table-row");
            $(".global-row .checkout__prices-table-value").html(`- ${formatPrice(obj.GlobalDiscountValue, true)}`);
        } else {
            $(".global-row").css("display", "none");
            $(".global-row .checkout__prices-table-value").html("");
        }
        if (obj.BundleDiscountValue) {
            $(".further-row").css("display", "table-row");
            $(".further-row .checkout__prices-table-value").html(`- ${formatPrice(obj.BundleDiscountValue, true)}`);
        } else {
            $(".further-row").css("display", "none");
            $(".further-row .checkout__prices-table-value").html("");
        }
        if (obj.CouponDiscountValue) {
            $(".coupon-row").css("display", "table-row");
            $(".coupon-row .checkout__prices-table-value").html(`- ${formatPrice(obj.CouponDiscountValue, true)}`);
        } else {
            $(".coupon-row").css("display", "none");
            $(".coupon-row .checkout__prices-table-value").html("");
        }
        var paymentAmount = obj.PaymentAmount;
        var awayFromFreeShipping = obj.DeliveryMethod.FreeShippingOver;
        var init_Postage = obj.DeliveryMethod.Price;
        if (paymentAmount == 0) {
            $('.fast-delivery-fee').html(formatPrice((obj.DeliveryMethod.AdditionalShippingFee + obj.DeliveryMethod.Price), true));
        } else if ((paymentAmount > 0) && (paymentAmount + 0.001 <= awayFromFreeShipping)) {
            awayFromFreeShipping = Math.ceil((awayFromFreeShipping - paymentAmount));
            $(".checkout-shipping-line__item-standard").text(formatPrice(init_Postage, true));
            $(".checkout-shipping-line__item-standard").removeClass("d-none");
            $(".checkout-shipping-line__item-free").addClass("d-none");
            $('.fast-delivery-fee').html(formatPrice((obj.DeliveryMethod.AdditionalShippingFee + obj.DeliveryMethod.Price), true));
            $('.free-row').css("display", "none");
        } else {
            $(".checkout-shipping-line__item-free").removeClass("d-none");
            $(".checkout-shipping-line__item-standard").addClass("d-none");
            $('.fast-delivery-fee').html(formatPrice(obj.DeliveryMethod.AdditionalShippingFee, true));
            $('.free-row').css("display", "table-row");
        }
        $(document.body).trigger("event.track", { type: 2033, uid: order.UID, tit: (new Date().getTime()) });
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
            success(res) {
                //
            },
            error(xhr) {
                //
            }
        });
    }


    function transferToTwoDecimal(param, isOrder) {
        var currencyCode = isOrder ? CURRENCY_ORDER_CODE : CURRENCY_CODE;
        // var specialCountry = ["JPY", "HUF", "TWD"];
        var specialCountry = ["JPY"];
        if (specialCountry.indexOf(currencyCode) >= 0) {
            return parseInt(Number(param)).toString();
        }
        return Number(param).toFixed(2).toString();
    }
});
function transferToTwoDecimal(param, isOrder) {
    var currencyCode = isOrder ? CURRENCY_ORDER_CODE : CURRENCY_CODE;
    // var specialCountry = ["JPY", "HUF", "TWD"];
    var specialCountry = ["JPY"];
    if (specialCountry.indexOf(currencyCode) >= 0) {
        return parseInt(Number(param)).toString();
    }
    return Number(param).toFixed(2).toString();
}





