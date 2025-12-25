import $ from 'jquery';
import '@/assets/css/tailwind.css';
import '@/util/jqueryEx';
import { formatPrice, reset_image, image_padding_bottom, getNumber } from '@/util/util';
import { pixelEventCount } from '@/util/pixelEventCount';

const AD_addToCart = function () { };


window.SHOP_PARAMS = {
    customer_id: '',
    finance: window.QUICK_SHOP_DATA.currencyRate.Finance === 0.0 ? 1 : window.QUICK_SHOP_DATA.currencyRate.Finance,
    finance_symbol: window.QUICK_SHOP_DATA.currencyRate.Symbol,
    cdn_domain: window.QUICK_SHOP_DATA.fullDomain,
    shop_name: window.QUICK_SHOP_DATA.seoInfo.Title,
    theme_id: '',
    shop_id: window.QUICK_SHOP_DATA.siteID,
    shop_env: '1',
    default_img: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==',
    template_name: 'index',
    template_type: '15',
    form_lang: { invalid_characters:"Contains invalid characters" },
    borderRadius: false,
    product_lang: {
        added_to_cart_successfully: "Added successfully",
        select_variant: "Please select a variant at least",
        off: "<span>{ count }%<\/span> OFF",
        save_html: "Save <span class='money'>{ saved_amount }<\/span>"
    },
    product_settings: {
        add_to_cart_process: "drawer",
    },
};
window.AllSave = window.QUICK_SHOP_MACRO_VALUE.all_save;
window.breakpoint = 960;
window.disabled_exts = ["global_version", "share_product", "blog_products", "boowc", "buy_on_others", "currency", "recommended_product", "top_products"];
window.mapped_exts = {
    reviews: 'reviews_nova.7b916908.js'
};

window.if_can_buy = window.QUICK_SHOP_DATA.ifCanbuy;

window.BUTTON_QUICK_SHOP = window.QUICK_SHOP_MACRO_VALUE.all_quick_shop;


$(() => {
    // 商品列表中子商品切换
    $(document).on('click', '.product-snippet__variants_radio[data-product-variants]', function() {
        if ($(this).hasClass('tw-shadow-inset-checked')) {
            // 重复点击取消选中，图片换成商品第一张图
            $(this).parent().children('.product-snippet__variants_radio').first().click();
            return;
        }
        const variant = $(this).data('product-variants');
        const $productImgWrapper = $(this).parent().siblings('.product-snippet__img-wrapper');
        const $productImg = $productImgWrapper.children('img').first();
        $(this).siblings('.tw-shadow-inset-checked').removeClass('tw-shadow-inset-checked');
        $(this).toggleClass('tw-shadow-inset-checked');
        $productImg.removeClass('tw-animate-zoom-fade-small');
        if (variant && variant.image && variant.image.src && $productImg.length > 0) {
            const data_src = reset_image(variant.image.src, '{width}x');
            const rate = image_padding_bottom(variant.image.width, variant.image.height);
            const wrapper_rate = $productImgWrapper.innerHeight() / $productImgWrapper.innerWidth() * 100;
            const img_size = getNumber(rate) > getNumber(wrapper_rate) ? { width: 'auto', height: '100%' } : { height: 'auto', width: '100%' };
            $productImg.attr({ 'data-src': data_src }).removeClass('lazyloaded').addClass('lazyload tw-animate-zoom-fade-small').css(img_size);
        }
    });
    // 图片加载过程中的背景
    // 适用于 <img class="loading_bg" src="" />
    $(document.body).find(".loading_bg").each(function() {
        if (this.complete) {
            $(this).removeClass("loading_bg");
        } else {
            $(this).one("load", function() {
                $(this).removeClass("loading_bg");
            });
        }
    });

    const $body = $(document.body);
    $(document).on('click', "[data-quick-shop]", (e, options) => {
        const product_id = e.currentTarget.getAttribute("data-track-product-id");
        const varition_id = e.currentTarget.getAttribute("data-track-product-varitionid");
        $.loading.show();
        $("#quick-shop").remove();
        $.get(`/api/get_product?locale=en&VaritionID=${varition_id}&ProductID=${  product_id}`, (res) => {
            $.loading.hide();
            const resp = JSON.parse(res);
            const product = resp && resp.data && resp.data.ProductInfo;
            const VariationAttributes = resp && resp.data && resp.data.Variations;
            const allVariant = resp && resp.data && resp.data.VariationRows;
            if (!product) return;
            const originData = $(document).data('djproduct');
            $(document).off('click.modal', '.quick-shop-modal').on('click.modal', '.quick-shop-modal', (e) => {
                const $target = $(e.target);
                if (($target.parents(".quick-shop-modal__content").length == 1 || $target.is(".quick-shop-modal__content")) && !($target.is(".quick-shop-close") || $target.parents(".quick-shop-close").length == 1))
                    return;
                $(document).data('djproduct', originData);
            });
            const selected = VariationAttributes != null ? VariationAttributes[0] : null;
            $(document).data('djproduct', {
                product,
                selected,
            });
            let _html = `<div class="tw-grid tw-grid-cols-12 grid-flow-col product-detail tw-px-5 tw-py-6 lg:tw-px-0 lg:tw-py-0 product-detail-${product.ID}" id="product_detail_${product.ID}" data-track="product" data-track-id="${product.ID}" data-track-price="${product.Price}" data-track-name="${product.Code}" style="grid-template-rows: auto 1fr;">`;
            _html += '<div class="tw-col-span-4 lg:tw-row-span-2 lg:tw-col-span-6 tw-border-b lg:tw-border-b-0 tw-border-t-0 tw-border-l-0 tw-border-r-0 tw-border-solid tw-border-gray-400 tw-pb-6 lg:tw-pb-0 lg:tw-pr-8 product-image">';
            _html += '<div class="tw-relative tw-text-0 tw-h-0 tw-overflow-hidden product-image-ajax" style="padding-bottom:100%;">';
            _html += `<img src="${ product.Images[0].Url }" class="tw-absolute tw-h-full tw-w-full tw-inset-0 tw-object-cover lazyload" data-sizes="auto" data-initial="1" data-src="${product.Images[0].Url}"/>`;
            _html += '</div></div>';
            _html += '<div class="tw-col-span-8 lg:tw-col-span-6 tw-px-3 lg:tw-px-0 tw-border-b lg:tw-border-b-0 tw-border-t-0 tw-border-l-0 tw-border-r-0 tw-border-solid tw-border-gray-400 tw-pb-6 lg:tw-pb-0 product-info__header">';
            _html += `<h1 class="tw-m-0 tw-text-title-color type-heading-font-family tw-text-lg lg:tw-text-xl tw-tracking-product-detail-heading-letter-spacing tw-leading-product-detail-heading-line-height tw-break-words modal_product-info__header_title">${product.Code}</h1>`;
            _html += `<div class="tw-text-price-color tw-leading-none tw-inline-block lg:tw-block tw-mt-4 tw-mr-2 tw-text-lg lg:tw-text-xl modal_product-info__header_price money">${formatPrice(window.QUICK_SHOP_DATA.currencyRate, product.Price)}</div>`;
            _html += '<div class="tw-leading-none empty:tw-hidden tw-flex tw-items-center">';
            _html += `<del class="tw-text-compare-at-price-color tw-mt-2 tw-text-sm lg:tw-text-price-font-size tw-mr-2 ${product.OriginalPrice <= product.Price ? 'tw-hidden':''} product-info__header_compare-at-price money">${  formatPrice(window.QUICK_SHOP_DATA.currencyRate, product.OriginalPrice)  }</del>`;
            _html += `<span class="tw-mt-2 product-info__off ${product.OriginalPrice <= product.Price ? 'tw-hidden':''}" data-off="<span>${product.SavePercent}</span> Off"><span>${product.SavePercent}</span> OFF</span>`;
            _html += '</div></div>';
            _html += `<form class="tw-col-span-12 lg:tw-col-span-6 product-info product-info-${product.ID} properties">`;
            _html += `<input type="hidden" name="variant_id" id="selected_variant_id_${product.ID}" value="" />`;
            _html += '<div class="product-info__body">';
            _html += '<div class="product-info__variants">';
            if(VariationAttributes){
                let v_html = '';
                let selectedOptValue = "";
                for (let i = 0; i < VariationAttributes.length; i++) {
                    const opt = VariationAttributes[i];
                    const optIdx = `option${  i}`;
                    for (var k = 0; k < product.VariationAttributeValues.length; k++) {
                        if(opt.AttributeID == product.VariationAttributeValues[k].VariationAttributeID){
                            selectedOptValue = product.VariationAttributeValues[k].Value;
                        }
                    }
                    /** 色卡支持，后续添加代码 **/
                    const variantDisabledArray = "";
                    v_html += '<div class="tw-mt-6 lg:tw-mt-4 product-info__variants_items">';
                    v_html += `<div class="tw-text-sm tw-capitalize tw-text-title-color tw-leading-4 type-heading-font-family product-info__variants_title">${opt.Name}</div>`;
                    v_html += '<div class="tw-flex tw-flex-wrap tw--mr-2.5 product-info__variants_value-wrapper">';
                    for (var k = 0; k < opt.Values.length; k++) {
                        const ischeck = opt.Values[k].Value == selectedOptValue ? " checked ":"";
                        const pinfo = opt.Values[k].Product;
                        v_html += '<span class="tw-relative tw-mt-2 tw-mr-3 tw-flex tw-items-center tw-break-words tw-min-w-10 tw-text-sm btn product-info__variants_value">';
                        v_html += `<input type="radio" class="tw-hidden product-info__variants_radio" name="${opt.AttributeID}" data-index="${i}" id="${optIdx}-${k}-${product.ID}" ${ischeck} data-uniqueid="${pinfo ? pinfo.UniqueID : ''}" value="${opt.Values[k].Value}" ${pinfo ? "":"disabled"} />`;
                        v_html += `<label for="${optIdx}-${k}-${product.ID}" data-variants-value="${opt.Values[k].Value}" class="tw-px-4 tw-py-2 tw-min-w-13 tw-text-center  tw-box-border tw-border tw-border-solid tw-border-light-border-color tw-rounded product-info__label options_label" data-options-order="${k}" data-click="select" data-track="switch_variants">`;
                        v_html += opt.Values[k].Value;
                        v_html += '</label>';
                        v_html += ' </span>';
                    }
                    v_html += '</div>';
                    v_html += '</div>';
                }
                _html += `${v_html  }</div>`;
            }
            _html += '<div class="product-info__btn">';
            _html += '<div class="tw-mt-6 lg:tw-mt-8 product-info__qty_container tw-flex">';
            if(product.AntiPenetrationGroupID != 0 || window.if_can_buy){
                _html += `<button type="button" class="tw-flex-1 tw-w-full tw-text-btn-text-color tw-bg-btn-bg-color tw-border-2 tw-border-btn-bg-color tw-text-btn-font-size tw-tracking-btn-letter-spacing type-heading-font-family tw-uppercase tw-box-content tw-border-none tw-outline-none tw-p-0 tw-h-12.5 tw-text-sm tw-cursor-pointer lg:hover:tw-opacity-75 active:tw-opacity-75 disabled:tw-opacity-40 disabled:tw-cursor-not-allowed tw-relative btn btn-secondary modal_product-info__add-to-cart" data-sku="${product.SKUProperties[0].SKU}" data-id="${product.ID}" data-price="${product.Price}" data-uniqueid="${product.UniqueID}" data-click="addToCart">`;
                _html += window.QUICK_SHOP_MACRO_VALUE.shop_add_to_cart;
                _html += '</button>';
            } else {
                _html += '<button type="button" class="tw-flex-1 tw-w-full tw-text-btn-text-color tw-bg-btn-bg-color tw-border-2 tw-border-btn-bg-color tw-text-btn-font-size tw-tracking-btn-letter-spacing type-heading-font-family tw-uppercase tw-box-content tw-border-none tw-outline-none tw-p-0 tw-h-12.5 tw-text-sm tw-cursor-pointer lg:hover:tw-opacity-75 active:tw-opacity-75 disabled:tw-opacity-40 disabled:tw-cursor-not-allowed tw-relative btn btn-secondary" disabled>';
                _html += window.QUICK_SHOP_MACRO_VALUE.shop_sold_out;
                _html += '</button>';
            }
            _html += '</div></div></div>';
            _html += '</form>';
            $body.data("_modal_overflow", $body.css("overflow")).css("overflow", "hidden");
            $(`<div class="tw-fixed tw-inset-0 tw-bg-black tw-bg-opacity-30  tw-flex tw-items-end lg:tw-items-center tw-justify-center tw-z-modal quick-shop-modal" id="quick-shop" style="background-color: rgba(0, 0, 0, 0.3);"><div style="background-color:rgba(255, 255, 255, 1);" class="tw-w-full lg:tw-w-180 tw-bg-white tw-box-border tw-p-0 lg:tw-p-8 tw-max-h-screen tw-overflow-y-scroll tw-overflow-x-visible tw-relative ${  window.SHOP_PARAMS.borderRadius ? " lg:tw-rounded-lg " : ""  } quick-shop-modal__content tw-transition-all tw-duration-200 tw-ease-in-out tw-transform lg:tw-scale-75 md:tw-translate-y-full tw-opacity-0">${
                _html  }<a href="javascript:;" class="tw-absolute tw-right-0 tw-top-0 tw-h-12 tw-w-12 tw-text-current tw-flex tw-items-center tw-justify-center tw-no-underline tw-text-2xl quick-shop-close" >${ 
                $("#close_svg").html()  }</a></div></div>`).appendTo(document.body);
            setTimeout(() => {
                $(".quick-shop-modal__content").removeClass("lg:tw-scale-75 md:tw-translate-y-full tw-opacity-0");
            }, 0);
            addListener();
            function addListener(){
                $(".product-info__variants_radio").change(function(e){
                    const index = parseInt($(this).attr("data-index"));
                    const val = $(this).val();
                    getVariation(index, val);
                });
                $(".modal_product-info__add-to-cart").off("click").on("click",() =>{
                    $.loading.show({ selector: ".modal_product-info__add-to-cart" });
                    addToCart();
                });
            }
            function getVariation(sindex, sval){
                const VariationAttrs = VariationAttributes;
                const _option = {};
                const _options = [];
                for (var i = 0; i < VariationAttrs.length; i++) {
                    _option[VariationAttrs[i].AttributeID] = $(`input:radio[name="${VariationAttrs[i].AttributeID}"]:checked`).val();
                    _options.push($(`input:radio[name="${VariationAttrs[i].AttributeID}"]:checked`).val());
                }
                const arr = JSON.parse(JSON.stringify(allVariant));
                let info = null;
                const garr = [];
                const sarr = [];
                for (var i = 0; i < arr.length; i++) {
                    const ac = arr[i].VariationAttributeValues.sort(sortByID);
                    const str = [];
                    let is_this = true;
                    for (var k = 0; k < ac.length; k++) {
                        str.push(ac[k].Value);
                        if(ac[k].Value != _option[ac[k].VariationAttributeID]){
                            is_this = false;
                        }
                    }
                    garr.push(str);
                    if(is_this){
                        info = arr[i];
                    }
                }
                for (var i = 0; i < garr.length; i++) {
                    if(sindex == 0){
                        if(garr[i][sindex] == sval){
                            var a = sindex == 0 ? 1:sindex;
                            for (var k = 0; k < a; k++) {
                                if(garr[i][k] == _options[k]){
                                    sarr.push(garr[i]);
                                }
                            }
                        }
                    } else if(sindex == 1){
                        const _sval = $("input[data-index=0]:checked").val();
                        if(garr[i][0] == _sval){
                            var a = sindex;
                            for (var k = 0; k < a; k++) {
                                if(garr[i][k] == _options[k]){
                                    sarr.push(garr[i]);
                                }
                            }
                        }
                    } else if(sindex == 2){
                        //
                    }
                }
                if(info == null){
                    $(`:radio[name='${VariationAttrs[sindex + 1].AttributeID}'][value='${  sarr[0][sindex + 1]  }']`).prop("checked", "checked");
                    const s1 = sarr[0];
                    const s2 = _options;
                    for (var k = 0; k < s1.length; k++) {
                        if(s1[k] != s2[k]){
                            $(`:radio[name='${VariationAttrs[k].AttributeID}'][value='${  s2[k]  }']`).prop("disabled", "disabled");
                        }
                    }
                    for (var i = 0; i < arr.length; i++) {
                        const s3 = arr[i].VariationAttributeValues.sort(sortByID);
                        var bo = true;
                        for (var k = 0; k < s3.length; k++) {
                            if(s3[k].Value != s1[k]){
                                bo = false;
                            }
                        }
                        if(bo){
                            info = arr[i];
                        }
                    }
                }
                const img = info.MainImage[0].Url;
                const imgs = info.Images;
                let img_index = 0;
                for (var i = 0; i < imgs.length; i++) {
                    if(imgs[i].Url == img){
                        img_index = i;
                        break;
                    }
                }
                $(".modal_product-info__header_price").html(formatPrice(window.QUICK_SHOP_DATA.currencyRate, info.Price));
                $(".modal_product-info__add-to-cart").attr("data-id", info.ID);
                $(".modal_product-info__add-to-cart").attr("data-uniqueid", info.UniqueID);
                $(".modal_product-info__add-to-cart").attr("data-sku", info.SKUProperties[0].SKU);
                $(".modal_product-info__add-to-cart").attr("data-price", info.Price);
                $(".product-detail").attr("id", `product_detail_${  info.ID}`);
                $(".product-detail").attr("data-track-id", info.ID);
                $(".product-detail").attr("data-uniqueid", info.UniqueID);
                let selectedOptValue = "";
                let _html = '';
                for (var i = 0; i < VariationAttrs.length; i++) {
                    const opt = VariationAttrs[i];
                    const optIdx = `option${  i}`;
                    for (var k = 0; k < info.VariationAttributeValues.length; k++) {
                        if(opt.AttributeID == info.VariationAttributeValues[k].VariationAttributeID){
                            selectedOptValue = info.VariationAttributeValues[k].Value;
                        }
                    }
                    const variantDisabledArray = "";
                    _html += '<div class="tw-mt-6 lg:tw-mt-4 product-info__variants_items">';
                    _html += `<div class="tw-text-sm tw-capitalize tw-text-title-color tw-leading-4 type-heading-font-family product-info__variants_title">${opt.Name}</div>`;
                    _html += '<div class="tw-flex tw-flex-wrap tw--mr-2.5 product-info__variants_value-wrapper">';
                    for (var k = 0; k < opt.Values.length; k++) {
                        var bo = false;
                        if(sindex == 0 && i > sindex){
                            for (var t = 0; t < sarr.length; t++) {
                                if( sarr[t][i] == opt.Values[k].Value){
                                    bo = true;
                                }
                            }
                        } else if(sindex == 1 && i >= sindex){
                            for (var t = 0; t < sarr.length; t++) {
                                if( sarr[t][i] == opt.Values[k].Value){
                                    bo = true;
                                }
                            }
                        } else{
                            bo = true;
                        }
                        const ischeck = opt.Values[k].Value == selectedOptValue ? " checked ":"";
                        _html += '<span class="tw-relative tw-mt-2 tw-mr-3 tw-flex tw-items-center tw-break-words tw-min-w-10 tw-text-sm btn product-info__variants_value">';
                        _html += `<input type="radio" class="tw-hidden product-info__variants_radio" ${bo == false ? "disabled":""} name="${opt.AttributeID}" data-index="${i}" id="${optIdx}-${k}-${product.ID}" ${ischeck} data-uniqueid="${opt.Values[k].Product.UniqueID}" value="${opt.Values[k].Value}" />`;
                        _html += `<label for="${optIdx}-${k}-${product.ID}" data-variants-value="${opt.Values[k].Value}" class="tw-px-4 tw-py-2 tw-min-w-13 tw-text-center  tw-box-border tw-border tw-border-solid tw-border-light-border-color tw-rounded product-info__label options_label" data-options-order="${k}" data-click="select" data-track="switch_variants">`;
                        _html += opt.Values[k].Value;
                        _html += '</label>';
                        _html += ' </span>';
                    }
                    _html += '</div>';
                    _html += '</div>';
                }
                $(".product-info__variants").html(_html);
                addListener();
            }
            function addToCart(){
                $(document.body).trigger("event.track", {type: 2});
                const param = {};
                param.quantity = 1;
                param.product_id = $(".modal_product-info__add-to-cart").attr("data-id");
                param.product_unique_id = $(".modal_product-info__add-to-cart").attr("data-uniqueid");
                $.ajax({
                    url: `/api/updatecart?cur=${  window.QUICK_SHOP_DATA.currency_code  }&Event=AddToCart`,
                    headers: {
                        Accept: "application/json; charset=utf-8"
                    },
                    type: 'PUT',
                    data: param,
                    "content-type": "application/x-www-form-urlencoded",
                    success(data) {
                        $.loading.hide();
                        $("#quick-shop").remove();
                        $body.css("overflow", $body.data("_modal_overflow"));
                        if(data.AmountLimitTip.length > 0){
                            $.toast.show({
                                content: data.AmountLimitTip,
                                type: "warning"
                            });
                        }
                        AD_addToCart({
                            UniqueID: $(".modal_product-info__add-to-cart").attr("data-uniqueid"),
                            SKU: $(".modal_product-info__add-to-cart").attr("data-sku"),
                            Name: $(".modal_product-info__header_title").innerHTML,
                            Category: product.Category.Name,
                            CategoryCode: product.CategoryID,
                            Quantity: 1,
                            Price: $(".modal_product-info__add-to-cart").attr("data-price"),
                            Currency: window.QUICK_SHOP_DATA.currency_code
                        });
                        pixelEventCount(2);
                        window.$(document).trigger('cart-drawer');
                        // 更新header购物车的数量显示
                        window.$(document).trigger('dj.common.cart.change', data);
                        const orderNameList = data.OrderItems.map((item) =>item.PName);
                      
                        let addedItem = {};

                        const orderList = data.OrderItems.map((item) =>{
                            if(item.Product.UniqueID == param.product_unique_id)addedItem = item;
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
                            "$value": data.PaymentAmount,
                            "AddedItemProductName": addedItem.Product.Name,
                            "AddedItemProductID": String(param.product_id),
                            "AddedItemSKU": addedItem.Product.SKUProperties[0].SKU,
                            "AddedItemCategories": [addedItem.Product.Category.Name],
                            "AddedItemImageURL": location.origin + addedItem.Product.MainImage[0].Url,
                            "AddedItemURL": location.origin + addedItem.Url,
                            "AddedItemPrice": addedItem.Product.Price,
                            "AddedItemQuantity": param.quantity,
                            "ItemNames": orderNameList,
                            "CheckoutURL": `${location.origin  }/${  window.QUICK_SHOP_DATA.siteID  }/checkouts/${  data.OrderToken}`,
                            "Items": orderList,
                            "CurrencySymbol" : window.QUICK_SHOP_DATA.currencyRate.Symbol,
                            "Language" : window.QUICK_SHOP_DATA.lang,
                            "CurrencyCode": window.QUICK_SHOP_DATA.currency_code,
                            "GlobalDiscountValue": data.GlobalDiscountValue
                        };
                        $(document.body).trigger("event.klaviyotrack",{methodName:"track",trackName:"Added to Cart",trackParam:item});
                    }
                });
            }
            function sortByID(s, t) {
                const a = s.VariationAttributeID;
                const b = t.VariationAttributeID;
                if (a < b) return -1;
                if (a > b) return 1;
            }
        });
    }).on("click", ".quick-shop-modal", (e) => {
        const $target = $(e.target);
        if (($target.parents(".quick-shop-modal__content").length == 1 || $target.is(".quick-shop-modal__content")) && !($target.is(".quick-shop-close") || $target.parents(".quick-shop-close").length == 1))
            return;
        $("#quick-shop").remove();
        $body.css("overflow", $body.data("_modal_overflow"));
    });
});