/* eslint-disable prefer-destructuring */
/* eslint-disable vars-on-top */
/* eslint-disable prefer-arrow-callback */
/* eslint-disable no-var */
import $ from 'jquery';
import "@/util/jqueryEx";
import { formatPrice } from "@/util/util";
import * as libphonenumber from "libphonenumber-js";
import "@/assets/css/checkout_set.css";
import "@/assets/css/iconfont.css";
import "./index.css";
import "@/util/countries_v1";

window.libphonenumber = libphonenumber;
const { siteSettings, location, order, globalConfig, SHOP_PARAMS, currency, macroValue, ORDER } = window;
SHOP_PARAMS.lang.have_been_applied = order.CouponDiscountValue ? `${macroValue.checkout_discount_on} <span class="symbolAndPriceOfOrder" data-price="0">${formatPrice(currency, order.CouponDiscountValue)}</span>` : '';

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
    var noShoppingList = siteSettings.undeliverableZones;
    noShoppingList.forEach(function (item) {
        if (item.entire_states) {
            delete window.Countries[item.country];
        } else {
            item.states.forEach(function (cityItem) {
                if (window.Countries[item.country]) delete window.Countries[item.country].provinces[cityItem];
            });
        }
    });
    var selectElement = document.getElementById("shipping_country_select");
    for (var key in window.Countries) {
        var countryDom = document.createElement("option");
        var alternateNames = `${window.Countries[key].code}#`;
        var alternateNamesList = window.Countries[key].alternate_names;
        alternateNamesList.forEach(function (item, index) {
            alternateNames += (`${item}#`);
        });
        alternateNames += key;
        countryDom.setAttribute("value", window.Countries[key].code);
        countryDom.setAttribute("data-alternate-names", alternateNames);
        countryDom.textContent = key;
        selectElement.append(countryDom);
    }
    loadEagle();
}, false);


$(function () {
    setTimeout(function () {
        try {
            var trackedInitiatedOrders = JSON.parse(localStorage._trackedInitiatedOrders || '[]').filter(function (o) {
                return new Date().getTime() - o.time < 3600000;
            });
            var tracked =
                trackedInitiatedOrders.filter(function (o) {
                    return o.id === order.OrderToken;
                }).length > 0;
            if (!tracked) {
                $(document.body).trigger('dj.initiateCheckout', ORDER);
                trackedInitiatedOrders.push({ time: new Date().getTime(), id: order.OrderToken });
            }
            localStorage._trackedInitiatedOrders = JSON.stringify(trackedInitiatedOrders);
        } catch (e) {
            $(document.body).trigger('dj.initiateCheckout', ORDER);
        }
    }, 1000);
});

try { if (window.performance || window.webkitPerformance) { var perf = window.performance || window.webkitPerformance; var timing = perf.timing; window.firstTiming = Date.now() - timing.navigationStart; } } catch (e) { }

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

        var h = $._data(document).events && $._data(document).events.click.filter(function (n) { return n.handler.toString().indexOf("dj.common.product.select") !== -1; }) || {};
        h.length && $(document).off("click", h[0].handler);
        $(document).on("click", "[data-product-id]:not(.modal)", function (event) {
            var id = $(event.target).data('product-id');
            if (!id) return;
            var url = $(event.target).data('product-url');
            var variantsId = $(event.target).data('product-variants-id');
            var variants = $(event.target).data('product-variants');
            var product = $(event.target).data('product'); $(document).trigger('dj.common.product.select', { id, url, variantsId, variants, product });
            event.stopPropagation();
            event.preventDefault();
            return false;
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
function unique(arr) {
    if (!Array.isArray(arr)) {
        console.log('type error!');
        return;
    }
    var arrry = [];
    var obj = {};
    for (var i = 0; i < arr.length; i++) {
        if (!obj[arr[i]]) {
            arrry.push(arr[i]);
            obj[arr[i]] = 1;
        } else {
            obj[arr[i]]++;
        }
    }
    return arrry;
}
$(function () {
    var order = window.order;
    $(".Return-pointer").click(function () {
        var e = window.MODEL;
        var firstItem = order.OrderItems[0].Url;
        window.location.href = e.state.stepValue === "1" ? firstItem : document.referrer;
    });
    var orderNameList = order.OrderItems.map(function (item) {
        return item.PName;
    });
    var categoriesList = order.OrderItems.map(function (item) {
        return item.Product.Category.Name;
    });
    var orderList = order.OrderItems.map(function (item) {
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
    // var klaviyoInfo = {
    //     "$value": order.PaymentAmount,
    //     "ItemNames": orderNameList,
    //     "CheckoutURL": `${location.origin}/${siteSettings.siteID}/checkouts/${order.orderToken}`,
    //     "Categories": unique(categoriesList),
    //     "Items": orderList,
    //     "CurrencySymbol": currency.Symbol,
    //     "Language": siteSettings.lang,
    //     "CurrencyCode": currency.Code,
    //     "GlobalDiscountValue": order.GlobalDiscountValue
    // };
    // $(document.body).trigger("event.klaviyotrack", { methodName: "track", trackName: "Started Checkout", trackParam: klaviyoInfo })

    window.onbeforeunload = function (e) {
        $(document.body).trigger("event.track", { type: 108, uid: order.UID });
        
    };
    if (window.name == "isReload") {
        $(document.body).trigger("event.track", { type: 111, uid: order.UID });
    }
    $(document.body).trigger("event.track", { type: 16, uid: order.UID });
    $(document.body).trigger("event.track", { type: 105, uid: order.UID });
    var USER_COUNTRY = window.siteSettings.countryCode.toUpperCase();
    var isFirst = true;

    var addressComplete;
    $("#shipping_country_select").change(function () {
        USER_COUNTRY = $(this).val();
        var province_list = getProvinceList();
        var province_code = order.ShippingAddress.State;
        if (province_code) {
            province_code = `${USER_COUNTRY}-${province_code}`;
        }
        var _html = `<select required type="text" placeholder="${macroValue.checkout_state}" name="province_code" tabindex="-1" aria-hidden="true" aria-label="no-label"  data-honeypot="true" aria-required="true" id="shipping_province_select" class="form-control checkout__form-control checkout-select shipping_province_select has-content">`;
        var selected = "";
        if (!province_code || province_code == 'ALL') {
            selected = "selected";
        }
        _html += `<option value="" disabled="" ${selected} data-province-msg="${macroValue.checkout_state}">${macroValue.checkout_state}</option>`;
        if (province_list.length > 0) {
            for (var i = 0; i < province_list.length; i++) {
                var code = province_list[i].code;
                var province_id = province_list[i].province_id;
                var is_select = code == province_code ? 'selected="selected"' : '';
                var name = province_list[i].name;
                _html += `<option value="${code}" ${is_select} data-alternate-names="${code}#${name}#${(code || '').split("-").pop()}#${province_list[i].alternate_names.join(",")}">${name}</option>`;
            }
        }
        _html += '</select>';
        _html += `<label for="province_code" class="placeholder"><span data-province-msg="${macroValue.checkout_state}">${macroValue.checkout_state}</span><span class="color-warning color-warning-primary d-none"> *</span></label>`;
        _html += `<label for="province_code" class="invalid-label valueMissing" data-province-msg="${macroValue.invalid_label_state}">${macroValue.invalid_label_state}</label>`;
        $(".province_code").html(_html);
        try {
            localStorage.setItem("shipping_country", USER_COUNTRY);
        } catch (error) { }
        if (!isFirst) {
            addressComplete = new google.maps.places.Autocomplete(
                document.getElementsByName('address')[0], {
                    types: ['geocode'],
                    componentRestrictions: {
                        country: [USER_COUNTRY]
                    }
                }
            );
            addressComplete.setFields(['address_components', 'formatted_address']);
            addressComplete.addListener('place_changed', function () {
                setTimeout(getGoogleAddress, 300);
            });
            $("input[name='address']").val('');
            window.MODEL.order.shipping_address.address = "";
        }
    });
    var country = order.ShippingAddress.Country;
    const itemAddress = order.ShippingAddress;
    if (!country) {
        country = USER_COUNTRY;
        var defaultCountryIsDisabled = false;
        Object.values(window.Countries).forEach(function (item) {
            if (item.code === USER_COUNTRY) defaultCountryIsDisabled = true;
        });
        var countryKeys = Object.keys(window.Countries);
        if (!defaultCountryIsDisabled && countryKeys.length) {
            var firstCountry = countryKeys[0];
            country = window.Countries[firstCountry].code;
        }
    }
    $("#shipping_country_select").val(country).change();
    if (itemAddress.Phone) {
        window.MODEL.order.shipping_address.phone = decodeURI(itemAddress.Phone);
        window.MODEL.state.isFlagShow = true;
        if (order.ShippingAddress.PhoneAreaCode) {
            setTimeout(function () {
                window.$("#phone_flag_select").val(itemAddress.PhoneAreaCode).change();
            }, 1000);
        }
    }
    isFirst = false;
    var script = document.createElement('script');
    script.src = "https://maps.googleapis.com/maps/api/js?key=AIzaSyDBGrOEd0W3ti1q6NBpFyCDg5Tfwfap7yY&libraries=places&callback=initGoogleMap";
    script.async = true;
    window.initGoogleMap = function () {
        addressComplete = new google.maps.places.Autocomplete(
            document.getElementsByName('address')[0], {
                types: ['geocode'],
                componentRestrictions: {
                    country: [country]
                }
            }
        );
        addressComplete.setFields(['address_components', 'formatted_address']);
        addressComplete.addListener('place_changed', function () {
            setTimeout(getGoogleAddress, 300);
        });
    };
    document.head.appendChild(script);
    window.paypalOrderID = "";
    function objectToBase64(obj) {
        const jsonStr = JSON.stringify(obj);
        return btoa(unescape(encodeURIComponent(jsonStr)));
    }
    function getQuickPay(jump) {
        if (!globalConfig.quickPay_enable) return;
        $(".quickpay-box").addClass("loading");
        var products = order.OrderItems;
        var data = products.map(function (i) {
            return {
                UniqueID: i.Product.UniqueID,
                Quantity: i.Quantity
            };
        });
        $.ajax({
            headers: {
                Accept: "application/json; charset=utf-8",
                "Content-Type": "application/json"
            },
            type: 'POST',
            data: JSON.stringify(data),
            url: `/api/quickpay?multiple=true&cur=${order.Currency}&coupon_code=${$("input[name='coupon_code']").val()}&style=${objectToBase64({ isBOX: true })}`,
            success (res) {
                $(".quickpay-box").removeClass("loading");
                var res = JSON.parse(res);
                if (res.no == 0) {
                    window.paypalOrderID = res.data.order.orderID;
                    $("#payFrame")[0].contentWindow.location.replace(window.atob(res.data.code));
                    $("#payFrame")[0].onload = function () {
                        $("#payFrame").css("display", "flex");
                        $(".quickpay-box").removeClass("loading");
                        $(".iframe-box").hide();
                    };
                } else {
                    $(".quickpay-wrapper").hide();
                }
            },
            error: function error(xhr) {
                $(".quickpay-wrapper").hide();
            }
        });
    }
    getQuickPay();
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
                    if ($(".quickpay-box").css("display") !== "none") {
                        getQuickPay();
                    }
                    refreshAmount(res.data || {});
                } else if (res.no == 1) {
                    couponBtnError(1, "");
                    $.post("/api/coupon/check", { order_token: order.OrderToken, coupon_code: "", no_shipping: true }, function (result) {
                        if (result.no === 0) {
                            var res = {};
                            try {
                                res = JSON.parse(result);
                            } catch (e) {
                                res = JSON.parse(JSON.stringify(result));
                            }
                            refreshAmount(res.data || {});
                        }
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
                if ($(".quickpay-box").css("display") !== "none") {
                    getQuickPay();
                }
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
            window.order.discount_code = '';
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
        try {
            localStorage.removeItem('Insurance');
            if (Insurance == null) {
                localStorage.setItem('Insurance', false);
            }
        } catch (error) { }
        $(".checkout__prices-table-total").html(formatPrice(currency, obj.PaymentAmount));
        $(".checkout-order__price").html(formatPrice(currency, obj.PaymentTotal));
        window.MODEL.state.discount_code_message = "";
        if (discount_val >= 0.001 || obj.CouponDiscountValue >= 0.001) {
            $("input[name='coupon_code']").val(coupon_data.Code);
            window.MODEL.state.discount_code_temp = coupon_data.Code;
            window.MODEL.order.discount_code = coupon_data.Code;
            if (obj.CouponDiscountValue >= 0.001) {
                window.MODEL.state.discount_code_message = `${macroValue.checkout_discount_on} <span class="symbolAndPriceOfOrder" data-price="0">${formatPrice(obj.CouponDiscountValue, currency)}</span>`;
                $(".symbolAndPriceOfOrder").text(formatPrice(currency, obj.CouponDiscountValue));
                $(".symbolAndPriceOfOrder").attr("data-price", obj.CouponDiscountValue);
            }
        } else {
            window.MODEL.state.discount_code_temp = "";
            window.MODEL.state.discount_code_message = "";
            window.MODEL.order.discount_code = "";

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
    function getGoogleAddress() {
        var _arr = $("input[name='address']").val().split(",");
        $("input[name='address']").val(_arr[0]);
        window.MODEL.order.shipping_address.address = _arr[0];
        var place = addressComplete.getPlace();
        var componentForm = {
            street_number: 'short_name',
            street_address: 'short_name',
            route: 'long_name',
            locality: 'short_name',
            sublocality: 'short_name',
            sublocality_level_1: 'short_name',
            sublocality_level_2: 'short_name',
            sublocality_level_3: 'short_name',
            sublocality_level_4: 'short_name',
            sublocality_level_5: 'short_name',
            administrative_area_level_1: 'short_name',
            administrative_area_level_1_long_name: 'long_name',
            administrative_area_level_2: 'short_name',
            administrative_area_level_3: 'short_name',
            administrative_area_level_4: 'short_name',
            administrative_area_level_5: 'short_name',
            country: 'short_name',
            sublocality_level_1: 'short_name',
            postal_code: 'short_name',
            postal_code_suffix: 'short_name'
        };
        if (place) {
            var country_code = "";
            var street_address = "";
            var street_number = "";
            var route = "";
            var locality = "";
            var sublocality = "";
            var postal_code = "";
            var administrative_area_level_1 = "";
            var administrative_area_level_1_long_name = "";
            var administrative_area_level_2 = "";
            var administrative_area_level_3 = "";
            var administrative_area_level_4 = "";
            var administrative_area_level_5 = "";
            var sublocality_level_1 = "";
            var sublocality_level_2 = "";
            var sublocality_level_3 = "";
            var sublocality_level_4 = "";
            var sublocality_level_5 = "";
            var postal_code_suffix = "";
            for (var i = 0; i < place.address_components.length; i++) {
                var addressType = place.address_components[i].types[0];
                if (componentForm[addressType]) {
                    if (addressType == "country") {
                        country_code = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "street_address") {
                        street_address = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "street_number") {
                        street_number = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "route") {
                        route = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "locality") {
                        locality = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "sublocality") {
                        sublocality = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "administrative_area_level_1") {
                        administrative_area_level_1 = place.address_components[i][componentForm[addressType]];
                        administrative_area_level_1_long_name = place.address_components[i].long_name;
                    } else if (addressType == "administrative_area_level_2") {
                        administrative_area_level_2 = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "administrative_area_level_3") {
                        administrative_area_level_3 = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "administrative_area_level_4") {
                        administrative_area_level_4 = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "administrative_area_level_5") {
                        administrative_area_level_5 = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "sublocality_level_1") {
                        sublocality_level_1 = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "sublocality_level_2") {
                        sublocality_level_2 = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "sublocality_level_3") {
                        sublocality_level_3 = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "sublocality_level_4") {
                        sublocality_level_4 = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "sublocality_level_5") {
                        sublocality_level_5 = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "postal_code") {
                        postal_code = place.address_components[i][componentForm[addressType]];
                    } else if (addressType == "postal_code_suffix") {
                        postal_code_suffix = place.address_components[i][componentForm[addressType]];
                    }
                }
            }
            if (street_number != "" && route != "") {
                $("input[name='address']").val(`${street_number} ${route}`);
                window.MODEL.order.shipping_address.address = `${street_number} ${route}`;
            } else if (street_address != "") {
                $("input[name='address']").val(street_address);
                window.MODEL.order.shipping_address.address = street_address;
            }
            if (locality != "") {
                $("input[name='city']").val(locality);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = locality;
            } else if (administrative_area_level_3 != "") {
                $("input[name='city']").val(administrative_area_level_3);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = administrative_area_level_3;
            } else if (sublocality != "") {
                $("input[name='city']").val(sublocality);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = sublocality;
            } else if (sublocality_level_1 != "") {
                $("input[name='city']").val(sublocality_level_1);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = sublocality_level_1;
            } else if (administrative_area_level_4 != "") {
                $("input[name='city']").val(administrative_area_level_4);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = administrative_area_level_4;
            } else if (sublocality_level_2 != "") {
                $("input[name='city']").val(sublocality_level_2);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = sublocality_level_2;
            } else if (administrative_area_level_5 != "") {
                $("input[name='city']").val(administrative_area_level_5);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = administrative_area_level_5;
            } else if (sublocality_level_3 != "") {
                $("input[name='city']").val(sublocality_level_3);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = sublocality_level_3;
            } else if (sublocality_level_4 != "") {
                $("input[name='city']").val(sublocality_level_4);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = sublocality_level_4;
            } else if (sublocality_level_5 != "") {
                $("input[name='city']").val(sublocality_level_5);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = sublocality_level_5;
            } else if (administrative_area_level_2 != "") {
                $("input[name='city']").val(administrative_area_level_2);
                $("input[name='city']").addClass("has-content");
                window.MODEL.order.shipping_address.city = administrative_area_level_2;
            }
            if (country_code == "ES") {
                var dom_province = $('#shipping_province_select');
                dom_province && dom_province.val(`${USER_COUNTRY}-${administrative_area_level_2}`);
                window.MODEL.order.shipping_address.province_code = `${USER_COUNTRY}-${administrative_area_level_2}`;
            } else if (country_code == "MX") {
                var dom_province = $('#shipping_province_select');
                $(`#shipping_province_select option:contains('${administrative_area_level_1_long_name}')`).attr('selected', true);
                window.MODEL.order.shipping_address.province_code = $('#shipping_province_select').val();
            } else if (administrative_area_level_1 != "") {
                var dom_province = $('#shipping_province_select');
                dom_province && dom_province.val(`${USER_COUNTRY}-${administrative_area_level_1}`);
                window.MODEL.order.shipping_address.province_code = `${USER_COUNTRY}-${administrative_area_level_1}`;
            }
            if (postal_code != "") {
                if (postal_code_suffix != "") {
                    postal_code = `${postal_code}-${postal_code_suffix}`;
                }
                $("input[name='zip']").val(postal_code.split(" ").join(""));
                $("input[name='zip']").addClass("has-content");
                window.MODEL.order.shipping_address.zip = postal_code.split(" ").join("");
            }
        }
    }
    function getProvinceList() {
        var n = $("#shipping_country_select").val();
        var country = n ? ($(`#shipping_country_select option[value=${n}]:first`).data("alternate-names") || "").split("#")[2] : "";
        var a = window.Countries[country] || {
            provinces: {}
        };
        var s = a.provinces;
        var d = Object.keys(s);
        var o = window.MODEL.order.shipping_address;
        o.country_code = $("#shipping_country_select:not(:hidden)").val() || o.country_code || "";
        o.country = o.country_code ? $("#shipping_country_select:not(:hidden) option:selected").text() || o.country : "";
        //o.province_code = d.length ? $("#shipping_province_select:not(:hidden)").val() || o.province_code || "" : "" == o.country_code ? "" : "ALL";
        //o.province = d.length ? o.province_code && ($("#shipping_province_select option:selected").text() || o.province) || "" : "ALL";
        o.phone_area_code = $("#shipping_phone_select:not(:hidden)").val() || o.phone_area_code || "";
        var list = d.map(function (e) {
            return $.extend({
                name: e
            }, s[e]);
        });
        window.MODEL.state.province_list = list;
        return list;
    }
    window.addEventListener('submitForm', function (e) {
        if ($(".shipping-product-item").length == 0) {
            $(document.body).trigger("event.track", { type: 18, data: "INFO Page product-item IS NULL", uid: order.UID });
            $(document.body).trigger("event.track", { type: 112, uid: order.UID });
            $.loading.hide();
            return;
        }
        var param = {};
        var arr = $(".form-container .checkout__form-group");
        for (var i = 0; i < arr.length; i++) {
            if (!$(arr[i]).hasClass('d-none')) {
                var field = $(arr[i]).attr("post-field");
                var _name = $(arr[i]).attr("data-name");
                if (field == "Country") {
                    param[field] = $("#shipping_country_select").val();
                    param.FullCountry = $("#shipping_country_select").find("option:selected").text();
                } else if (field == "State") {
                    var str = $("#shipping_province_select").val();
                    param[field] = str.split("-")[1];
                    param.FullState = $("#shipping_province_select").find("option:selected").text();
                } else {
                    param[field] = $(`*[name='${_name}']`).val();
                }
            }
        }
        param.Email = $("input[name='contact_email']").val();
        param.PhoneAreaCode = $("#phone_flag_select").val();
        var obj = {
            order_token: order.OrderToken,
            shipping_address: param
        };
        var endTime = new Date().getTime();
        var time = (endTime - window.startTime) / 1000;
        $(document.body).trigger("event.track", { type: 19, data: `Time:${time}`, uid: order.UID });
        $(document.body).trigger("event.track", { type: 109, uid: order.UID });
        $.ajax({
            headers: {
                Accept: "application/json; charset=utf-8",
                "Content-Type": "application/json",
            },
            "Content-Type": "application/json",
            type: 'PUT',
            url: '/api/checkout/shipping-address',
            data: JSON.stringify(obj),
            success (res) {
                $.loading.hide();
                switch (res.no) {
                case 0:
                    $(document.body).trigger("event.klaviyotrack", {
                        methodName: "identify", trackParam: {
                            '$email': $("input[name='contact_email']").val(),
                            '$first_name': $("input[name='first_name']").val(),
                            '$last_name': $("input[name='last_name']").val(),
                            '$phone_number': $("input[name='phone']").val(),
                            '$address1': $("input[name='address']").val() || '',
                            '$address2': $("input[name='address1']").val() || '',
                            '$city': $("input[name='city']").val() || '',
                            '$country': $("select[name='country_code'] option:selected").text(),
                            '$region': $("select[name='province_code'] option:selected").text() || '',
                            '$zip': $("input[name='zip']").val() || '',
                            '$source': 'Started Checkout'
                        }
                    });
                    $(document.body).trigger("event.track", { type: 110, ltm: time, uid: order.UID });
                    setTimeout(function () {
                        if (window.MODEL.state.newsletter) {
                            $.loading.show();
                            $.ajax({
                                url: "/emailsubscribe",
                                type: "post",
                                dataType: "text",
                                data: {
                                    email: param.Email
                                },
                                complete () {
                                    $.loading.hide();
                                    window.location.href = `/${siteSettings.siteID}/checkouts/${order.OrderToken}?step=shipping_method`;
                                }
                            });
                        } else {
                            $.loading.show();
                            window.location.href = `/${siteSettings.siteID}/checkouts/${order.OrderToken}?step=shipping_method`;
                        }
                    }, 100);
                    break;
                case 4:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR 4", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    $.toast.show({ content: macroValue.layer_zipcode_invalid, type: "error" });
                    break;
                case -9:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR -9", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    break;
                case -8:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR -8", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    break;
                case -7:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR -7", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    $.toast.show({ content: macroValue.layer_error_city, type: "error" });
                    break;
                case -6:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR -6", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    $.toast.show({ content: macroValue.layer_error_state, type: "error" });
                    break;
                case -5:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR -5", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    $.toast.show({ content: macroValue.layer_error_address1, type: "error" });
                    break;
                case -4:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR -4", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    $.toast.show({ content: macroValue.layer_error_postcode, type: "error" });
                    break;
                case -3:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR -3", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    setTimeout(function () {
                        $.toast.show({ content: macroValue.layer_delivery_unavailable });
                    }, 1000);
                    break;
                case 1:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR 1", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    break;
                case 2:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR 2", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    break;
                case 5:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR 2", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    $.toast.show({ content: macroValue.layer_email_incorrect, type: "error" });
                    break;
                default:
                    $(document.body).trigger("event.track", { type: 18, data: "shipping-address ERROR", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    setTimeout(function () {
                        $.toast.show({ content: 'shipping address error happened!' });
                    }, 1000);
                    break;
                }
            },
            error (xhr) {
                setTimeout(function () {
                    $(document.body).trigger("event.track", { type: 18, data: "INFO PAGE NETWORK ERROR", uid: order.UID });
                    $(document.body).trigger("event.track", { type: 112, uid: order.UID });
                    $.loading.hide();
                    $.toast.show({ content: "open error", type: "error" });
                }, 1000);
            }
        });
    }, false);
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
            url: `/tracking/pixel?${query}`
        });
    }
    function transferToTwoDecimal(param, isOrder) {
        var specialCountry = ["JPY"];
        if (specialCountry.indexOf(window.PARAMETER.currency_code) >= 0) {
            return parseInt(Number(param)).toString();
        }
        return Number(param).toFixed(2).toString();
    }
});
function transferToTwoDecimal(param, isOrder) {
    // var specialCountry = ["JPY", "HUF", "TWD"];
    var specialCountry = ["JPY"];
    if (specialCountry.indexOf(window.PARAMETER.currency_code) >= 0) {
        return parseInt(Number(param)).toString();
    }
    return Number(param).toFixed(2).toString();
}


window.addEventListener('message', function (e) {
    try {
        var obj = JSON.parse(e.data);
        if (obj.types === "btnClick") {
            var siteDomain = window.btoa(document.domain);
            $(document.body).trigger("event.googletrack", { et: 2102, dm: siteDomain, oid: window.paypalOrderID });
        }
    } catch (error) { }
});
