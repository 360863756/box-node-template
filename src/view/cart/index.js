import '@/assets/css/checkout_set.css';
import '@/assets/css/tailwind.css';
import './index.css';
import { formatPrice } from '@/util/util';
import $ from 'jquery';
import '@/util/lodash';

window.ORDER_FORMATE_PRICE = formatPrice(window.carSetting.currencyRate, 33333.12);
window.STAND_FORMATE_PRICE = formatPrice(window.carSetting.currencyRate, 33333.12);
window.CURRENCY_CODE = window.carSetting.currencyRate.Value;
window.CURRENCY_ORDER_CODE = window.carSetting.currencyRate.Value;
const cartObj = {};
cartObj.settings = null;
cartObj.section = null;
cartObj.cart_recommended_products_number = 0;
cartObj.is_cart_recommended_products_show = false;
const AD_beginCheckout = function () {
};

$(() => {

    let pixelInit = false;
    const shop_host = window.location.host;
    const hasError = false;
    const couponObj = {};
    let all_invalid = true;
    let _tk = '';
    _tk = getQueryVariable('tk');
    _tk = _tk === false ? '' : _tk;

    function getQueryVariable(variable) {
        const query = window.location.search.substring(1);
        const vars = query.split('&');
        if (!vars) {
            return false;
        }
        for (let i = 0; i < vars.length; i++) {
            const pair = vars[i].split('=');
            if (pair[0] === variable) {
                return pair[1];
            }
        }
        return false;
    }


    let quickpayTimer = null;
    window.paypalOrderID = '';

    function objectToBase64(obj) {
        const jsonStr = JSON.stringify(obj);
        return btoa(unescape(encodeURIComponent(jsonStr)));
    }

    function getQuickPay(jump) {
        if (!window.carSetting.globalConfig.quickPay_enable) {
            return;
        }

        if (quickpayTimer) clearTimeout(quickpayTimer);
        const data = $.map($('#products-ul .cart__item'), (item) => {
            const input = $(item).find('input[data-track-type=\'input\']');
            return {
                UniqueID: +input.data('uniqueid'),
                Quantity: +input.val(),
            };
        });
        if (!data.length) {
            $('.quickpay-box').hide();
            return;
        }
        quickpayTimer = setTimeout(() => {
            $('.quickpay-box').addClass('loading');
            $.ajax({
                headers: {
                    Accept: 'application/json; charset=utf-8',
                    'Content-Type': 'application/json',
                },
                type: 'POST',
                url: `/api/quickpay?multiple=true` + `&style=${  objectToBase64({ isBOX: true })}`,
                data: JSON.stringify(data),
                success (res) {
                    var res = JSON.parse(res);
                    window.paypalOrderID = res.data.order.OrderID;
                    if (res.no === 0) {
                        if (window.carSetting.siteType === 'B')
                            $('.quickpay-box').removeClass('loading');
                        if (jump) window.location.href = res.data.order.PaypalApproveURL;
                        else {
                            $('.iframe-box').css('display', 'flex');
                            $('#payFrame').hide();
                            $('#payFrame')[0].contentWindow.location.replace(window.atob(res.data.code));
                            $('#payFrame')[0].onload = function () {
                                $('#payFrame').css('display', 'block');
                                $('.quickpay-box').removeClass('loading');
                                $('.iframe-box').hide();
                            };
                        }

                    } else {
                        $('.quickpay-box').hide();
                    }
                },
                error: function error(xhr) {
                    $('.quickpay-box').hide();
                },
            });
        }, 500);
    }

    if (window.carSetting.siteType === 'B') {
        $('#quickpay-btn').on('click', () => {
            getQuickPay(true);
        });
    }

    var cart = {
        init (cartObj) {
            cart.model.selected = (cartObj.OrderItems || []).map((item) => item.ID);
            cart.render(cartObj);
            getQuickPay();
            cart.bindEvents();
        },
        settings: {},
        model: {
            selected: [],
            cartObj: {},
            timeout: 0,
        },
        render (cartObj) {
            window.cartObj = cartObj;
            cart.model.cartObj = cartObj; // save model
            cartObj.all_selected = (cartObj.OrderItems || []).filter((item) => item.available).every((item) => cart.model.selected.indexOf(item.variant_id) !== -1);
            cartObj.available_items = (cartObj.OrderItems || []).filter((item) => item.available);
            cartObj.available_items_count = 0;
            cartObj.available_items.map((item) => {
                cartObj.available_items_count += (item.quantity - 0);
            });
            cartObj.selected_count = cart.model.selected.length;
            const initialValue = $('.cart_progress-bar').data('width') || 0;
            let discountPrice = 0;
            Object.keys($.discountPrice || {}).map((i) => discountPrice += ($.discountPrice[i] - 0));
            const items = cartObj.OrderItems;
            let cid = '';
            const cartRemoveText = window.carSetting.macro.cart_remove;
            const noStockText = window.carSetting.macro.region_no_stock;
            if (items && items.length > 0) {
                $('.cart-items').removeClass('d-none');
                $('.subtotal_money').html(formatPrice(window.carSetting.currencyRate, cartObj.OriginalAmount));
                $('.plugin__bundle__cart__total-price').html(formatPrice(window.carSetting.currencyRate, cartObj.PaymentAmount));
                let _html = '';
                for (let i = 0; i < items.length; i++) {
                    const item = items[i];
                    cid += `${item.Product.CategoryID  },`;
                    const product_price = item.Product.Price;
                    const product_num = item.Quantity;
                    const variant_id = item.Product.VaritionID != 0 ? item.Product.VaritionID : '';
                    let products_price = (Number(product_price) * Number(product_num)).toFixed(2);
                    let originalPrice = (Number(item.Product.OriginalPrice) * Number(product_num)).toFixed(2);
                    const productUniqueId = item.Product.UniqueID;
                    products_price = formatPrice(window.carSetting.currencyRate, products_price);
                    originalPrice = formatPrice(window.carSetting.currencyRate, originalPrice);
                    const variationAttr = item.Product.VariationAttributeValues;
                    let _href = `/products/${  encodeURIComponent(item.Product.Name)}`;// + "?productid=" + item.ID
                    if (item.Product.VaritionID != 0) {
                        _href += `?variation=${  item.Product.VaritionID}`;
                    } else {
                        _href += `?productid=${  item.Product.ID}`;
                    }
                    if (item.Invalid == false) {
                        all_invalid = false;
                    }
                    //<div class="cannot-buy">
                    //    <button class="remove-invalid" data-id="${item.ID}">{{ get_macro_value "cart_remove" }}</button>
                    //</div>
                    const _class = item.Invalid == true ? ' invalid-product' : '';
                    _html += `<li class="cart__item cart__item_enabled${_class}" data-cart-id="${item.ID}" data-id="${variant_id}" data-uniqueid="${productUniqueId}" data-track="item" data-track-id="${item.Product.UniqueID}" data-cart-id="item${i}" data-track-number="${item.Quantity}" data-track-price="${item.Product.Price}" data-track-name="${item.Product.Name}">
                                <a href="${_href}" class="cart__img" data-track-product_id="${item.Product.ID}">
                                    <img alt="${item.Product.Name}" src="${item.Product.MainImage.length > 0 ? item.Product.MainImage[0].Url : item.Product.Images[0].Url}">
                                </a>
                                <div class="cart__detail">
                                    <div class="cart__content">
                                        <a class="product_title_link" href="${_href}">
                                            <span class="product_title dj_skin_product_title_font_family">${item.Product.Name}</span>
                                            <span class="product_title product_sub_title dj_skin_product_title_font_family">${item.Product.SubTitle}</span>
                                        </a>
                                        <div class="spec">`;
                    if (item.Product.VaritionID != 0 && variationAttr) {
                        let vValue = '';
                        let vLabel = '';
                        for (let k = 0; k < variationAttr.length; k++) {
                            vLabel = variationAttr[k].VariationAttribute.Name;
                            vValue = variationAttr[k].Value;
                            _html += `<p class="hide_cart2 item-spec-1">
                                            <span style="color: #212121;">${vLabel}</span>: ${vValue}
                                        </p>`;
                        }
                    }
                    _html += `</div></div>`;
                    _html += `<div class="cart__price"><span class="d-inline-block cart__now-price dj_skin_product_detail_price money">${formatPrice(window.carSetting.currencyRate, product_price)}</span>`;
                    if (item.Product.OriginalPrice > item.Product.Price) {
                        _html += `<del class="dj_skin_product_compare_at_price cart__compare-at-price dj_skin_product_detail_compare_at_price money">${formatPrice(window.carSetting.currencyRate, item.Product.OriginalPrice)}</del>`;
                    }
                    _html += '</div>';
                    _html += `<div class="cart__qty cart__qty-wrap">
                                    <a href="javascript:;"  data-track="cart-minus-quantity" data-track-type="button" data-track-product_id="${item.Product.ID}" def="${item.Product.ID}" class="cart__counter cart__counter_sub counter-less" alt="-">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="24" height="24" style="enable-background:new 0 0 28 28" xml:space="preserve"><path d="M15 22h8c.6 0 1 .4 1 1s-.4 1-1 1h-8c-.6 0-1-.4-1-1s.4-1 1-1z" style="fill-rule:evenodd;clip-rule:evenodd" transform="translate(-5 -9)"/></svg>
                                    </a>
                                    <input data-track-type="input" data-track-product_id="${item.Product.ID}" data-uniqueid="${productUniqueId}" class="cart__qty-input" name="update[${item.Product.ID}]" count="${item.Product.ID}" def="${item.Product.ID}" type="number" step="1" value="${product_num}" min="1" max="100" />
                                    <a href="javascript:;" data-track="cart-add-quantity" data-track-type="button" data-track-product_id="${item.Product.ID}" def="${item.Product.ID}" class="cart__counter cart__counter_sub counter-add" alt="+" max="100">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="24" height="24" style="enable-background:new 0 0 28 28" xml:space="preserve"><path d="M19 14.7c.6 0 1 .4 1 1v3h3c.6 0 1 .4 1 1s-.4 1-1 1h-3v3c0 .6-.4 1-1 1s-1-.4-1-1v-3h-3c-.6 0-1-.4-1-1s.4-1 1-1h3v-3c0-.6.4-1 1-1z" style="fill-rule:evenodd;clip-rule:evenodd" transform="translate(-5 -5)"/></svg>
                                    </a>
                                    <button class="remove-invalid" data-id="${item.ID}">${cartRemoveText}</button>
                                </div>
                                <div class="cart__remove">
                                    <a class="cart-remove" href="javascript:;" data-track-product_id="${item.Product.ID}" data-uniqueid="${productUniqueId}">
                                        <svg t="1645524818569" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3473" width="24" height="24"><path d="M840 288H688v-56c0-40-32-72-72-72h-208C368 160 336 192 336 232V288h-152c-12.8 0-24 11.2-24 24s11.2 24 24 24h656c12.8 0 24-11.2 24-24s-11.2-24-24-24zM384 288v-56c0-12.8 11.2-24 24-24h208c12.8 0 24 11.2 24 24V288H384zM758.4 384c-12.8 0-24 11.2-24 24v363.2c0 24-19.2 44.8-44.8 44.8H332.8c-24 0-44.8-19.2-44.8-44.8V408c0-12.8-11.2-24-24-24s-24 11.2-24 24v363.2c0 51.2 41.6 92.8 92.8 92.8h358.4c51.2 0 92.8-41.6 92.8-92.8V408c-1.6-12.8-12.8-24-25.6-24z" p-id="3474"></path><path d="M444.8 744v-336c0-12.8-11.2-24-24-24s-24 11.2-24 24v336c0 12.8 11.2 24 24 24s24-11.2 24-24zM627.2 744v-336c0-12.8-11.2-24-24-24s-24 11.2-24 24v336c0 12.8 11.2 24 24 24s24-11.2 24-24z" p-id="3475"></path></svg>
                                    </a>
                                </div>
                                <div class="cart__total counter-value dj_skin_product_detail_price money">${products_price}</div></div></li><p class="${_class} no-stock-region">${noStockText}</p>`;
                }
                $('#products-ul').html(_html);
                if (all_invalid) {
                    $('.cart__checkout').attr('disabled', 'disabled');
                } else {
                    $('.cart__checkout').removeAttr('disabled');
                }
                if (cid.length > 0 && pixelInit == false) {
                    cid = cid.substr(0, cid.length - 1);
                    const script = document.createElement('script');
                    script.type = 'text/javascript';
                    script.src = `/etrack/tag2/site_get.js?host=${  shop_host  }&cid=${  cid}`;
                    script.onload = function () {
                        pixelInit = true;
                    };

                }
                if (cartObj.GlobalDiscountValue >= 0.1) {
                    const price_result_e = formatPrice(window.carSetting.currencyRate, cartObj.GlobalDiscountValue);
                    $('#show_result_e').removeClass('d-none');
                    $('.price_result_e').html(price_result_e);
                } else {
                    $('#show_result_e').addClass('d-none');
                    $('.price_result_e').html('');
                }
                if (cartObj.DiscountValue >= 0.01 || cartObj.CouponDiscountValue >= 0.001) {
                    if (cartObj.BundleDiscountValue >= 0.001) {
                        const price_result_n = formatPrice(window.carSetting.currencyRate, cartObj.BundleDiscountValue);
                        $('#show_result_n').removeClass('d-none');
                        $('.price_result_n').html(price_result_n);
                    } else {
                        $('#show_result_n').addClass('d-none');
                        $('.price_result_n').html('');
                    }
                    if (cartObj.CouponDiscountValue >= 0.001) {
                        const CouponDiscountValue = (cartObj.CouponDiscountValue).toFixed(2);
                        const price_result_t = formatPrice(window.carSetting.currencyRate, cartObj.CouponDiscountValue);
                        $('#show_result_t').removeClass('d-none');
                        $('.price_result_t').html(price_result_t);
                    } else {
                        $('#show_result_t').addClass('d-none');
                        $('.price_result_t').html('');
                    }
                } else {
                    $('#show_result_n').addClass('d-none');
                    $('.price_result_n').html('');
                    $('#show_result_t').addClass('d-none');
                    $('.price_result_t').html('');
                }
                $('.currency_tips').find('b').html(cartObj.Currency);
            } else {
                $('.no-cart').removeClass('d-none');
                $('.cart-items').addClass('d-none');
            }
        },
        bindEvents () {
            const $cart = $('#cart');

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
                        quantity: 0,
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
                        quantity,
                    });
                }, 300);
            });
            $cart.off('click.delete').on('click.delete', '.cart-remove', function () {
                const $this = $(this);
                const $productItem = $this.parents('.cart__item');

                $(document).trigger('updateCart', {
                    product_id: $productItem.attr('data-id'),
                    unique_id: $productItem.attr('data-uniqueid'),
                    id: $productItem.attr('data-cart-id'),
                    quantity: 0,
                });
            });
            $cart.off('click.remove').on('click.remove', '.remove-invalid', function () {
                const $id = $(this).data('id');
                $(document).trigger('removeItem', {
                    item_id: $id,
                });
            });
            $(document).off('dj.cart.refresh').on('dj.cart.refresh', $.debounce(() => {
                $.ajax({
                    type: 'GET',
                    dataType: 'json',
                    contentType: 'application/json; charset=utf-8',
                    url: `/api/cart/available?_=${  (new Date()).getTime()  }${_tk == '' ? '' : `&tk=${  _tk}`}`,
                    success (res) {
                        if (res.data && res.data.AmountLimitTip.length > 0) {
                            $.toast.show({
                                content: res.data.AmountLimitTip,
                                type: 'warning',
                            });
                        }
                        cart.render(res.cart);
                    },
                });
            }, 50));
            $(document).off('updateCart').on('updateCart', (event, data) => {
                cart.update(data);

            });
            $(document).off('removeItem').on('removeItem', (event, data) => {
                cart.remove(data);

            });
            $(document).off('refreshCart').on('refreshCart', (event, data) => {
                cart.render(data);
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
                        eventName: 'cart_input_quantity',
                    });
                    $(document).trigger('updateCart', {
                        product_id: $productItem.attr('data-id'),
                        unique_id: $productItem.attr('data-uniqueid'),
                        id: $productItem.attr('data-cart-id'),
                        quantity,
                    });
                }
            });

            $cart.off('click.submit').on('click.submit', '.cart__checkout:not(.cart__checkout_disabled)', () => {
                $.loading.show({
                    selector: '.cart__checkout',
                });
                $.ajax({
                    headers: {
                        Accept: 'application/json; charset=utf-8',
                    },
                    type: 'GET',
                    dataType: 'json',
                    url: `/api/cart/available?_=${  new Date().getTime()  }&Event=InitiateCheckout${  _tk == '' ? '' : `&tk=${  _tk}`}`,
                    success (res) {
                        if (res.no == 0) {
                            if (res.data && res.data.AmountLimitTip.length > 0) {
                                $.toast.show({
                                    content: res.data.AmountLimitTip,
                                    type: 'warning',
                                });
                                return;
                            }
                            const arr = res.data.OrderItems;
                            const items = [];
                            for (let i = 0; i < arr.length; i++) {
                                let sku = '';
                                let category = '';
                                if (arr[i].Product.SKUProperties) {
                                    sku = arr[i].Product.SKUProperties[0].SKU;
                                }
                                if (arr[i].Product.Category) {
                                    category = arr[i].Product.Category.Name;
                                }
                                items.push({
                                    'UniqueID': arr[i].Product.UniqueID,
                                    'ProductSKU': sku,
                                    'Name': arr[i].Product.Name,
                                    'Category': category,
                                    'Quantity': arr[i].Quantity,
                                    'SellingPrice': arr[i].Price,
                                });
                            }
                            Pixel_Event_Count(4);
                            try {
                                AD_beginCheckout({
                                    Total: res.data.PaymentAmount,
                                    Currency: res.data.Currency,
                                    OrderItems: items,
                                    ShippingFee: res.data.RealDeliveryFee,
                                });
                            } catch (e) {
                                console.log('');
                            }
                            setTimeout(() => {
                                try {
                                    sessionStorage.setItem('back', document.referrer);
                                } catch (e) {
                                }
                                window.location.reload();
                                window.location.href = `/${  window.carSetting.siteID  }/checkouts/${  res.data.OrderToken}`;
                            }, 500);
                            $.loading.hide();
                        } else if (res.no == 1 && res.promotions == null) {
                            $.loading.hide();
                            $.toast.show({
                                content: window.carSetting.macro.toast_giftSoldout,
                                type: 'error',
                            });
                        } else if (res.no == 1 && res.promotions != null) {
                            $.loading.hide();
                            const str = window.carSetting.macro.toast_giftOutofstock2;

                            $.toast.show({
                                content: str,
                                type: 'error',
                            });
                        } else if ((res.no == 2) || (res.no == 3)) {
                            window.location.reload();
                        }
                    },
                });
            });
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
            const currencyCode = window.CURRENCY_CODE;
            $.ajax({
                type: 'PUT',
                data: {
                    quantity: reqParams.quantity,
                    product_id: reqParams.product_id,
                    product_unique_id: reqParams.unique_id,
                },
                dataType: 'json',
                url: `/updatecart?cur=${currencyCode}&desc=true${  _tk == '' ? '' : `&tk=${  _tk}`}`,
                success (ret) {
                    cart.render(ret);
                    window.$(document).trigger('dj.common.cart.change', ret);
                    $(document.body).trigger('variant-switch-close');
                    $('.cart_loading_mask').hide();
                    $(document).trigger('scroll');
                    if (ret.AmountLimitTip.length > 0) {
                        $.toast.show({
                            content: ret.AmountLimitTip,
                            type: 'warning',
                        });
                    }

                    if (window.carSetting.siteType === 'B') {
                        //
                    } else if ($('.quickpay-box').css('display') !== 'none') {
                        getQuickPay();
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
                            type: 'error',
                        });
                    $(document.body).trigger('variant-switch-close');
                    $('.cart_loading_mask').hide();
                    $(document).trigger('scroll');
                },
            });
        },
        remove (reqParams) {
            $('.cart_loading_mask').show();
            const {item_id} = reqParams;
            const item = cart.model.cartObj.OrderItems.filter((item) => item.ID == item_id)[0];
            const oldData = JSON.parse(JSON.stringify(cart.model.cartObj));
            $.ajax({
                type: 'POST',
                data: {},
                dataType: 'json',
                url: `/removeinvalid?item_id=${  item_id}`,
                success (ret) {
                    $('.cart_loading_mask').hide();
                    const arr = cart.model.cartObj.OrderItems;
                    const items = [];
                    for (let i = 0; i < arr.length; i++) {
                        if (arr[i].ID != item_id) {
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
                            type: 'error',
                        });
                    $(document.body).trigger('variant-switch-close');
                    $('.cart_loading_mask').hide();
                    $(document).trigger('scroll');
                },
            });
        },
    };
    $.cart = cart;

    function refreshCart() {
        $.ajax({
            type: 'GET',
            dataType: 'json',
            contentType: 'application/json; charset=utf-8',
            url: `/api/cart/available?_=${  (new Date()).getTime()  }${_tk === '' ? '' : `&tk=${  _tk}`}`,
            success(e) {
                if (e.data && e.data.AmountLimitTip.length > 0) {
                    $.toast.show({
                        content: e.data.AmountLimitTip,
                        type: 'warning',
                    });
                }

                cart.init((e && e.data) || {});
            },
            error(e) {
                console.log('output🚀🚀🚀', e);
            },
        });
    }

    refreshCart();


    const $cart = $('#cart');
    $cart.off('click.submit').on('click.submit', '.cart__checkout:not(.cart__checkout_disabled)', () => {
        $.loading.show({
            selector: '.cart__checkout',
        });
        $.ajax({
            headers: {
                Accept: 'application/json; charset=utf-8',
            },
            type: 'GET',
            dataType: 'json',
            url: `/api/cart/available?_=${  new Date().getTime()  }&Event=InitiateCheckout${  _tk == '' ? '' : `&tk=${  _tk}`}`,
            success (res) {
                if (res.no == 0) {
                    if (res.data && res.data.AmountLimitTip.length > 0) {
                        $.toast.show({
                            content: res.data.AmountLimitTip,
                            type: 'warning',
                        });
                        return;
                    }
                    const arr = res.data.OrderItems;
                    const items = [];
                    for (let i = 0; i < arr.length; i++) {
                        let sku = '';
                        let category = '';
                        if (arr[i].Product.SKUProperties) {
                            sku = arr[i].Product.SKUProperties[0].SKU;
                        }
                        if (arr[i].Product.Category) {
                            category = arr[i].Product.Category.Name;
                        }
                        items.push({
                            'UniqueID': arr[i].Product.UniqueID,
                            'ProductSKU': sku,
                            'Name': arr[i].Product.Name,
                            'Category': category,
                            'Quantity': arr[i].Quantity,
                            'SellingPrice': arr[i].Price,
                        });
                    }
                    Pixel_Event_Count(4);
                    try {
                        AD_beginCheckout({
                            Total: res.data.PaymentAmount,
                            Currency: res.data.Currency,
                            OrderItems: items,
                            ShippingFee: res.data.RealDeliveryFee,
                        });
                    } catch (e) {
                        console.log('');
                    }
                    setTimeout(() => {
                        window.location.reload();
                        window.location.href = `/${  window.carSetting.siteID  }/checkouts/${  res.data.OrderToken}`;
                        $.loading.hide();
                    }, 500);
                } else if (res.no == 1 && res.promotions == null) {
                    $.loading.hide();
                    $.toast.show({
                        content: window.carSetting.macro.toast_giftSoldout,
                        type: 'error',
                    });
                } else if (res.no == 1 && res.promotions != null) {
                    $.loading.hide();
                    const str = window.carSetting.macro.toast_giftOutofstock2;
                    $.toast.show({
                        content: str,
                        type: 'error',
                    });
                } else if ((res.no == 2) || (res.no == 3)) {
                    window.location.reload();
                }
            },
        });
    });

    function Pixel_Event_Count(type, country, val) {
        //type: 1:"PageView" 2:"AddToCart" 3:"AddPaymentInfo" 4:"InitiateCheckout" 5:"Purchase"
        let query = 'EventName=';
        query += (type == 1 ? 'PageView' : type == 2 ? 'AddToCart' : type == 3 ? 'AddPaymentInfo' : type == 4 ? 'InitiateCheckout' : 'Purchase');
        if (type == 5) {
            query += `&DeliveryCountry=${  country  }&Value=${  val}`;
        }
        $.ajax({
            headers: {
                Accept: 'application/json; charset=utf-8',
                'Content-Type': 'application/json; charset=utf-8',
                'Access-Control-Allow-Origin': '*',
            },
            type: 'get',
            url: `/tracking/pixel?${  query}`,
            success (res) {
                //
            },
            error (xhr) {
                //
            },
        });
    }
});
