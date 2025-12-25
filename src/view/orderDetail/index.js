/* eslint-disable no-underscore-dangle */
/* eslint-disable camelcase */
/* eslint-disable prefer-destructuring */
/* eslint-disable vars-on-top */
/* eslint-disable prefer-arrow-callback */
/* eslint-disable no-var */
import $ from 'jquery';
import "bootstrap/dist/js/bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import "@/util/jqueryEx";
import '@/util/imgLazy';
import "@/assets/css/tailwind.css";
import "./index.css";
import moment from "moment";
import { formatPrice } from "@/util/util";


const { order, macroValue, siteSettings } = window;
function refundCheck(callback) {
    $.loading.show();
    var params = {
        order_id: order.OrderID,
    };
    $.ajax({
        headers: {
            Accept: "application/json; charset=utf-8",
        },
        type: 'GET',
        data: params,
        dataType: 'json',
        contentType: 'application/json;charset=utf-8',
        url: '/api/refund_status',
        success(res) {
            if (res.no !== 0) {
                return $.toast.show({ content: macroValue.account_cannotCancel, type: 'error', timeOut: 10000 });
            }
            var canRefund = !res.data;
            return canRefund ? callback() : $("#refundCheckTip").modal("show");
        },
        complete() {
            $.loading.hide();
        }
    });
}
$(".pay_now").click(function () {
    window.location.href = `/${siteSettings.siteID}/checkouts/${order.OrderToken}`;
});
Date.prototype.format = function (fmt) {
    var o = {
        "M+": this.getMonth() + 1,
        "d+": this.getDate(),
        "h+": this.getHours(),
        "m+": this.getMinutes(),
        "s+": this.getSeconds(),
        "q+": Math.floor((this.getMonth() + 3) / 3),
        "S": this.getMilliseconds()
    };
    if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
    }
    for (var k in o) {
        if (new RegExp("(" + k + ")").test(fmt)) {
            fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        }
    }
    return fmt;
}
$(".cancel_order").click(function () {
    var orderID = $(this).attr("data-id");
    refundCheck(function () {
        $("#sendCancelOrder").attr("data-id", orderID);
        $("#areYouSureModal").modal("show");
    });
});
$(".return_refund").click(function () {
    $(".detail-div").css("display", "none");
    $(".type-div").css("display", "");
    document.scrollingElement.scrollTop = 0;
    $(document.body).trigger("event.track", { type: 21 });
});
$("#sendContactService").click(function () {
    $("#areYouSureModal").modal("hide");
    window.fcWidget.open();
});
$("#showCancelErrorModal").click(function () {
    $("#areYouSureModal").modal("hide");
    $("#cancelErrorModal").modal("show");
});
$("#sendCancelOrder").click(function () {
    $.loading.show();
    var orderID = $(this).attr("data-id");
    var data = {
        id: Number(orderID)
    };
    $.ajax({
        headers: {
            Accept: "application/json; charset=utf-8",
        },
        type: 'PUT',
        data: JSON.stringify(data),
        dataType: 'json',
        contentType: 'application/json;charset=utf-8',
        url: '/account/order/cancel',
        beforeSend() { },
        success(res) {
            $("#cancelErrorModal").modal("hide");
            if (res.no == 0) {
                window.location.reload();
            } else {
                $.toast.show({
                    content: macroValue.account_cannotCancel,
                    type: 'error',
                    timeOut: 10000
                });
            }
            $.loading.hide();
        }
    });
});
$(".customer_service").click(function () {
    window.fcWidget.open();
});
$("#sendFormInfoBtn").click(function () {
    var form = document.getElementById('sendCancelForm');
    form.addEventListener("submit", function () {
        $.loading.show({
            selector: "#sendFormInfoBtn"
        });
        var serializeUrl = $("#sendCancelForm").serializeArray();
        var res = serializeUrl.reduce(function (prev, cur) {
            prev[cur.name] = cur.value;
            return prev;
        }, {});
        res = JSON.stringify(res);
        $.ajax({
            dataType: "text",
            contentType: "application/json;charset=UTF-8",
            type: 'POST',
            data: res,
            url: '/addemailcontact',
            success() {
                $.loading.hide();
                $("#formModal").modal("hide");
            },
        });
    });
});





$(function () {
    $(document).on('click', '.product-snippet__variants_radio[data-product-variants]', function () {
        if ($(this).hasClass('tw-shadow-inset-checked')) {
            $(this).parent().children('.product-snippet__variants_radio').first().click();
            return;
        }
        var variant = $(this).data('product-variants');
        var $productImgWrapper = $(this).parent().siblings('.product-snippet__img-wrapper');
        var $productImg = $productImgWrapper.children('img').first();
        var imports = window.template.defaults.imports;
        $(this).siblings('.tw-shadow-inset-checked').removeClass('tw-shadow-inset-checked');
        $(this).toggleClass('tw-shadow-inset-checked');
        $productImg.removeClass('tw-animate-zoom-fade-small');
        if (variant && variant.image && variant.image.src && $productImg.length > 0) {
            var data_src = imports.reset_image(variant.image.src, '{width}x');
            var rate = imports.image_padding_bottom(variant.image.width, variant.image.height);
            var wrapper_rate = $productImgWrapper.innerHeight() / $productImgWrapper.innerWidth() * 100;
            var img_size = imports.getNumber(rate) > imports.getNumber(wrapper_rate) ? { width: 'auto', height: '100%' } : { height: 'auto', width: '100%' };
            $productImg.attr({ 'data-src': data_src }).removeClass('lazyloaded').addClass('lazyload tw-animate-zoom-fade-small').css(img_size);
        }
    });
    $(document.body).find(".loading_bg").each(function () {
        if (this.complete) {
            $(this).removeClass("loading_bg");
        } else {
            $(this).one("load", function () {
                $(this).removeClass("loading_bg");
            });
        }
    });
});



$(function () {
    const { OrderItems } = order;
    OrderItems.forEach(($value) => {
        $(`.total-money-${$value.ID}`).html(formatPrice(window.siteSettings.currency, $value.Price * $value.Quantity));
        var param = encodeURIComponent($value.ProductName);
        var item = $value;
        if (item.Product.VaritionID !== 0) {
            param += `?variation=${item.Product.VaritionID}`;
        } else {
            param += `?productid=${item.Product.ID}`;
        }
    });
});

$(function () {
    var time = new Date(order.PaySuccessAt);
    $(".order-info__item_value-time").html(moment(time).format('YYYY-MM-DD hh:mm:ss'));
});


$(function () {
    var endDate = new Date();
    var refundInfo = order.RefundRequest;
    if (refundInfo) {
        var _msg = '';
        switch (refundInfo.State) {
            case 0:
                _msg = macroValue.refund_msg_1;
                countTime();
                break;
            case 1:
                _msg = macroValue.refund_msg_2;
                _msg = _msg.split('<b></b>').join(macroValue.all_email_address);
                break;
            case 3: case 5:
                _msg = macroValue.refund_msg_3;
                _msg = _msg.split('<b></b>').join(macroValue.all_email_address);
                break;
            case 2: case 4:
                _msg = macroValue.refund_msg_4;
                _msg = _msg.split('<b></b>').join(macroValue.all_email_address);
            default:
                break;
        }
        endDate = new Date(new Date().getTime() + (refundInfo.TimeLeft * 1000));
        $(".ref-msg").html(_msg);
    }

    $('input[type=radio][name=return_type]').change(function () {
        $("#type-select").empty();
        var s = $("input[name='return_type']:checked").val();
        if (s === "0") {
            $("#type-select").append(`<option value="0">${macroValue.reason_item_1}</option>
                    <option value="1">${macroValue.reason_item_2}</option>
                    <option value="2">${macroValue.reason_item_3}</option>
                    <option value="3">${macroValue.reason_item_4}</option>
                    <option value="4">${macroValue.reason_item_5}</option>`);
        } else {
            $("#type-select").append(`<option value="2">${macroValue.reason_item_3}</option>
                    <option value="3">${macroValue.reason_item_4}</option>
                    <option value="1">${macroValue.reason_item_2}</option>
                    <option value="5">${macroValue.reason_item_6}</option>
                    <option value="6">${macroValue.reason_item_7}</option>
                    <option value="7">${macroValue.reason_item_8}</option>`);
        }
        $(".reason-div").css("display", "");
        $(".refund-submit").css("display", "");
        $("#reason-are").val('');
    });
    $(".image-file-input").change(function () {
        var formData = new FormData();
        var file = $(this)[0].files;
        var len = file.length;
        var max_size = 1024 * 1024 * 5;
        var img = $(".reason-div").find(".write_images img");
        if (file[0].size >= max_size) {
            $.toast.show({
                content: macroValue.all_failed,
                type: 'error'
            });
            return;
        }
        formData.append('file', file[0]);
        formData.append('order_id', order.OrderID);
        if (len + img.length > 9) { $(".image-file-input").val(""); return; }
        if (img.length >= 8) {
            $(".image-select-div").css("display", "none");
        }
        $.loading.show();
        $.ajax({
            url: "/api/upload_image",
            type: "POST",
            data: formData,
            async: false,
            cache: false,
            contentType: false,
            processData: false,
            success(res) {
                $.loading.hide();
                if (res.no === 0) {
                    var _html = '<div class="tw-reviews-relative tw-reviews-w-30 tw-reviews-h-30 tw-reviews-mr-2.5 tw-reviews-mb-2 tw-reviews-inline-flex tw-reviews-items-center tw-reviews-justify-center tw-reviews-cursor-pointer tw-reviews-border tw-reviews-border-solid tw-reviews-border-light-border-color write_images">';
                    _html += `<img class="tw-reviews-relative tw-reviews-z-10 tw-reviews-max-w-full tw-reviews-max-h-full" src="${res.data}">`;
                    _html += '<i class="tw-reviews-absolute tw-reviews-p-4 tw-reviews-z-10 write__image-remove" style="right: -.75rem;top: -.75rem;">';
                    _html += '<svg width="16px" height="16px" viewBox="0 0 16 16">';
                    _html += '<path d="M9.08373973,8 L14.7840494,2.29705621 C15.0719835,2.00668579 15.0719835,1.53834033 14.7840494,1.24796991 L14.7500176,1.21817841 C14.4595331,0.928700933 13.9897734,0.928700933 13.6992889,1.21817841 L8.00110629,6.92750609 L2.30505063,1.21605044 C2.01481433,0.927983186 1.54668519,0.927983186 1.25644889,1.21605044 L1.2224172,1.24584194 C1.08024702,1.38371894 1,1.57335537 1,1.77144907 C1,1.96954277 1.08024702,2.15917921 1.2224172,2.29705621 L6.92272682,8 L1.2224172,13.7029438 C0.934483002,13.9933142 0.934483002,14.4616597 1.2224172,14.7520301 L1.25432191,14.7839496 C1.54455821,15.0720168 2.01268734,15.0720168 2.30292364,14.7839496 L8.00323328,9.08100577 L13.7035429,14.7839496 C13.9937792,15.0720168 14.4619083,15.0720168 14.7521446,14.7839496 L14.7819224,14.7520301 C15.0698566,14.4616597 15.0698566,13.9933142 14.7819224,13.7029438 L9.08161274,8 L9.08373973,8 Z" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"></path>';
                    _html += '</svg></i></div>';
                    $("#file-form").prepend(_html);
                    handleRemove();
                } else {
                    $.toast.show({
                        content: macroValue.submit_failed,
                        type: 'error'
                    });
                }
            },
            error() {
                $.loading.hide();
                $.toast.show({
                    content: macroValue.submit_failed,
                    type: 'error'
                });
            }
        });
    });
    $(".link-to-order-list").click(function () {
        window.location.reload();
    });
    $(".refund-submit").click(function () {
        var s = $("input[name='return_type']:checked").val(),
            a = $("#type-select").val(),
            o = $("#reason-are").val() || "",
            v = [];
        $(".reason-div").find(".write_images img").each((function () {
            v.push(`https://${window.location.host + $(this).attr("src")}`);
        }));
        var param = {
            Type: parseInt(s, 10),
            Reason: parseInt(a, 10),
            Description: o,
            Images: v,
            OrderID: order.OrderID
        };
        $.ajax({
            url: "/api/refund_request",
            headers: {
                Accept: "application/json; charset=utf-8",
                "Content-Type": "application/json; charset=utf-8"
            },
            type: "POST",
            data: JSON.stringify(param),
            beforeSend() {
                $.loading.show();
            },
            success(res) {
                $.loading.hide();
                if (res.no === 0) {
                    refundInfo = res.data;
                    $(".r-type").html(refundInfo.Type === 0 ? macroValue.no_return : macroValue.return_refund);
                    const reasonSet = [macroValue.reason_item_1, macroValue.reason_item_2, macroValue.reason_item_3, macroValue.reason_item_4, macroValue.reason_item_5, macroValue.reason_item_6, macroValue.reason_item_7, macroValue.reason_item_8]
                    $(".r-reason").html(reasonSet[refundInfo.Reason]);
                    $(".type-div").css("display", "none");
                    $(".success-div").css("display", "");
                    document.scrollingElement.scrollTop = 0;
                } else {
                    $.toast.show({
                        content: macroValue.submit_failed,
                        type: 'error'
                    });
                }
            },
            error() {
                $.loading.hide();
                $.toast.show({
                    content: macroValue.submit_failed,
                    type: 'error'
                });
            }
        });
    });
    $(".big-img-close,#bigimg").click(function () {
        $("#bigimg").css("display", "none");
        $("#bigimg .img-load-div").empty();
    });
    $(".view-refund, .blue-btn").click(function () {
        var imgs = refundInfo.Images;
        for (var i = 0; i < imgs.length; i++) {
            $(".pics").append(`<img class="zoom-img" src="${imgs[i]}" />`);
        }
        $(".zoom-img").click(function () {
            var imgsrc = $(this).attr('src');
            $("#bigimg").css("display", "block");
            $("#bigimg .img-load-div").html(`<img src=${imgsrc} />`);
        });
        var _date = new Date(refundInfo.CreatedAt);
        $(".c-time").html(_date.format("yyyy-MM-dd hh:mm"));
        $(".r-type").html(refundInfo.Type == 0 ? macroValue.no_return : macroValue.return_refund);
        const reasonSet = [macroValue.reason_item_1, macroValue.reason_item_2, macroValue.reason_item_3, macroValue.reason_item_4, macroValue.reason_item_5, macroValue.reason_item_6, macroValue.reason_item_7, macroValue.reason_item_8]
        $(".r-reason").html(reasonSet[refundInfo.Reason]);
        $(".r-des").html(refundInfo.Description);
        var paths = refundInfo.Path;
        var state = refundInfo.Progress;
        $(".steps").removeClass('step1').addClass(`step${state}`);
        var _html = '';
        var _html1 = '';
        for (var i = 0; i < paths.length; i++) {
            if (state > i) {
                _html += `<img class="ac-img img${i + 1}" src="/publicshare/resource/87/2bacc70c-badf-4d85-a88c-2f671280cb52.PNG" />`;
            } else if (state == i && state == paths.length - 1) {
                _html += `<img class="ac-img img${i + 1}" src="/publicshare/resource/87/2bacc70c-badf-4d85-a88c-2f671280cb52.PNG" />`;
            } else if (state == i) {
                _html += `<img class="ok-img img${i + 1}" src="/publicshare/resource/86/46f63442-2c0b-4cf3-ba98-b23ac5e8d1fd.PNG" />`;
            } else {
                _html += `<img class="df-img img${i + 1}" src="/publicshare/resource/79/f233a4bf-01fa-44bb-bbb9-2c1e7f1346e3.PNG" />`;
            }
            if (i < paths.length - 1) {
                _html += `<div class="step-line line-${i + 1}"></div>`;
            }
            _html1 += `<div class="step-str step-str${i + 1}">${paths[i]}</div>`;
        }
        $(".steps-top").html(_html);
        $(".steps-bottom").html(_html1);
        var _msg = '';
        switch (refundInfo.State) {
            case 0:
                _msg = macroValue.refund_msg_1;
                countTime();
                break;
            case 1:
                _msg = macroValue.refund_msg_2;
                _msg = _msg.split('<b></b>').join(macroValue.all_email_address);
                break;
            case 3: case 5:
                _msg = macroValue.refund_msg_3;
                _msg = _msg.split('<b></b>').join(macroValue.all_email_address);
                break;
            case 2: case 4:
                _msg = macroValue.refund_msg_4;
                _msg = _msg.split('<b></b>').join(macroValue.all_email_address);
                break;
        }
        $(".step-msg").html(_msg);
        endDate = new Date(new Date().getTime() + (refundInfo.TimeLeft * 1000));
        $(".detail-div").css("display", "none");
        $(".success-div").css("display", "none");
        $(".status-div").css("display", "");
        document.scrollingElement.scrollTop = 0;
    });
    $(".back-order").click(function () {
        window.location.reload();
    });
    function handleRemove() {
        $(".write__image-remove").click(function () {
            $(this).parent().fadeOut("normal", (function () {
                $(this).remove();
                $(".image-select-div").css("display", "");
            }));
        });
    }
    function countTime() {
        var date = new Date();
        var now = date.getTime();
        var end = endDate.getTime();
        var leftTime = end - now;
        var d, h, m, s, ms;
        if (leftTime >= 0) {
            h = Math.floor(leftTime / 1000 / 60 / 60);
            m = Math.floor(leftTime / 1000 / 60 % 60);
            s = Math.floor(leftTime / 1000 % 60);
            ms = Math.floor(leftTime % 1000);
            if (ms < 100) {
                ms = `0${ms}`;
            }
            if (s < 10) {
                s = `0${s}`;
            }
            if (m < 10) {
                m = `0${m}`;
            }
            if (h < 10) {
                h = `0${h}`;
            }
        } else {
            h = "00";
            m = "00";
            s = "00";
        }
        $(".h-txt").html(h);
        $(".m-txt").html(m);
        $(".s-txt").html(s);
        setTimeout(function () {
            countTime();
        }, 1000);
    }
});