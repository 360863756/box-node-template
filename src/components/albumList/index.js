// eslint-disable-next-line no-unused-vars
// eslint-disable-next-line no-underscore-dangle

import $ from 'jquery';
import { addStylesToDocument, formatPrice } from '@/util/util';

$(() => {
    const { collection, data, globalConfig, id, currencyRate, macro } = window.albumListSetting;
    const { text_layout: textLayout } = data.setting;
    let productList = [];
    if (collection.products) {
        const products = JSON.parse(collection.products);
        productList = products.Products;
    } else {
        productList = [];
    }
    const maxLen = data.setting.num;

    // eslint-disable-next-line no-underscore-dangle
    let _html = '';
    let tmpl = '';
    for (let i = 0; i < productList.length; i++) {
        if (i > maxLen - 1) {
            break;
        }

        const item = productList[i].Product;
        // eslint-disable-next-line no-underscore-dangle
        let _href = `/products/${encodeURIComponent(item.Name)}?productid=${item.ID}`;

        if (item.VaritionID !== 0) {
            _href += `?variation=${item.VaritionID}`;
        } else {
            _href += `?productid=${item.ID}`;
        }

        if (item.URL && item.URL.indexOf('/products') >= 0) {
            _href = item.URL;
        }

        // eslint-disable-next-line no-underscore-dangle
        const _ix = i + 3;
        let gc = `-ms-grid-column: ${_ix};`;

        if (_ix > 4) {
            gc = `margin-top: 1.875rem;-ms-grid-row:2;-ms-grid-column: ${_ix - 4};`;
        }
        _html += `<div class="product-snippet ${
            globalConfig.product_quick_view_on ? ' tw-relative tw-h-full' + ' tw-box-border' : ''
        } tw-text-${textLayout || globalConfig.product_layout || 'left'} text_layout" data-track-id="${
            item.ID
        }" style="'+${gc}+'margin-right: 1.875rem;">`;

        _html += `<a href="${_href}" class="tw-relative tw-block tw-overflow-hidden tw-w-full ${
            globalConfig.general_style === 'round' ? 'tw-rounded-lg ' : ''
        }product-snippet__img-wrapper ${
            globalConfig.product_image_hover_on ? 'product-snippet__img-hover ' : ''
        } common__img-wrapper_lazy" style="padding-bottom: 100%;">`;

        _html += `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover ${
            globalConfig.general_style === 'round' ? 'tw-rounded-lg ' : ''
        }lazyload" `;

        _html += `data-sizes="auto" data-src="${item.Images[0].Url}" alt="${data.setting.image.alt}">`;

        if (globalConfig.product_image_hover_on) {
            if (item.Images.length >= 2) {
                _html += `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover tw-invisible ${
                    globalConfig.general_style === 'round' ? 'tw-rounded-lg' : ''
                } lazyload" `;
                _html += `data-sizes="auto" data-src="${
                    item.Images.length === 1 ? item.Images[0].Url : item.Images[1].Url
                }"  alt="${data.setting.image.alt}">`;
            }
        }

        if (globalConfig.product_label_discount_on) {
            if (item.OriginalPrice > item.Price) {
                _html += `<div class="tw-absolute tw-top-2 tw-left-2 lg:tw-top-4 lg:tw-left-4 tw-uppercase tw-leading-4 lg:tw-leading-5 tw-tracking-tight tw-text-xs tw-px-1 tw-bg-discount-label-bg-color tw-text-discount-label-text-color ${
                    globalConfig.general_style === 'round' ? 'tw-rounded-full' : ''
                } product-info__label product-info__header_tag">`;
                _html += `${macro.all_save}</div>`;
            }
        }

        _html += '</a>';
        _html += '<h3 class="tw-m-0 tw-p-0 tw-mt-5 product-snippet__title-normal dj_skin_product_list_title">';
        _html += `<a href="${_href}" class="tw-block tw-no-underline tw-text-sm tw-text-title-color type-heading-font-family lg:tw-text-snippet-font-size tw-tracking-snippet-letter-spacing tw-leading-snippet-line-height ${
            globalConfig.type_snippet_text_uppercase_on ? 'tw-uppercase' : ''
        } lg:tw-transition-opacity lg:tw-duration-300 lg:hover:tw-opacity-60">`;
        // eslint-disable-next-line no-unused-vars
        _html += `${item.Name}</a></h3>`;

        if (item.SubTitle && item.SubTitle.length > 0) {
            tmpl +=
                '<h4 class="tw-m-0 tw-p-0 product-snippet__title-normal dj_skin_product_list_title dj_skin_product_list_subtitle">';
            tmpl += `<a href="${item.URL}"`;
            tmpl += `class="tw-block tw-no-underline tw-text-title-color type-heading-font-family tw-text-xs tw-tracking-snippet-letter-spacing tw-leading-snippet-line-height ${
                globalConfig.type_snippet_text_uppercase_on ? 'tw-uppercase' : ''
            } lg:tw-transition-opacity lg:tw-duration-300 lg:hover:tw-opacity-60">`;
            // eslint-disable-next-line no-unused-vars
            tmpl += `${item.SubTitle}</a></h4>`;
        }

        _html += '<div class="tw-mt-2.5 tw-text-0 tw-leading-none product-snippet__price-wrapper">';
        _html += `<div class="tw-inline-block tw-mr-2 tw-max-w-full tw-truncate tw-text-sm tw-text-price-color lg:tw-text-price-font-size ${
            globalConfig.type_price_same_with === 'heading' ? 'type-heading-font-family' : 'type-text-font-family'
        } type-text-font-family">`;
        _html += `<span class="money symbol-price" data-price="${item.Price}">${formatPrice(
            currencyRate,
            item.Price
        )}</span></div>`;

        if (item.OriginalPrice > item.Price) {
            _html += `<del class="tw-inline-block tw-max-w-full tw-truncate tw-text-sm tw-text-compare-at-price-color lg:tw-text-price-font-size ${
                globalConfig.type_price_same_with === 'heading' ? 'type-heading-font-family' : 'type-text-font-family'
            } money symbol-price" data-price="${item.OriginalPrice}">`;
            _html += formatPrice(currencyRate, item.OriginalPrice);
            _html += '</del>';
        }
        _html += '</div>'; //这里可能需要折扣信息
        _html += '</div>';
    }
    $(`.collection_products-${id}-cover`).after(_html);
    console.log(textLayout,'-');
    if (productList.length <= 0) {
        let empty_html = '';
        for (let i = 0; i < 6; i++) {
            empty_html += `<div class="product-snippet ${
                globalConfig.product_quick_view_on ? ' tw-relative tw-h-full tw-box-border' : ''
            } tw-text-${textLayout || globalConfig.product_layout || 'left'} text_layout" data-track-id="0">`;

            empty_html += `<a href="javascript:;" class="tw-relative tw-block tw-overflow-hidden tw-w-full ${
                globalConfig.general_style === 'round' ? 'tw-rounded-lg' : ''
            } product-snippet__img-wrapper ${
                globalConfig.product_image_hover_on ? 'product-snippet__img-hover' : ''
            } common__img-wrapper_lazy" style="padding-bottom: 100%;">`;
            empty_html += `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover ${
                globalConfig.general_style === 'round' ? 'tw-rounded-lg' : ''
            } lazyload"`;
            empty_html +=
                'data-sizes="auto" data-src="https://cn.cdn.shoplazza.com/0745b09b31974decc653e9a927fb444c_720x_nw.jpg" alt="">';

            if (globalConfig.product_image_hover_on) {
                empty_html += `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover tw-invisible ${
                    globalConfig.general_style === 'round' ? 'tw-rounded-lg' : ''
                } lazyload" `;
                empty_html +=
                    'data-sizes="auto" data-src="https://cn.cdn.shoplazza.com/e7ca42376e46eebd6fab67ba8fb0327e_720x_nw.jpg" alt="">';
            }
            if (globalConfig.product_label_discount_on) {
            }

            empty_html += '</a>';
            empty_html += '<h3 class="tw-m-0 tw-p-0 tw-mt-5 product-snippet__title-normal dj_skin_product_list_title">';
            empty_html += `<a href="javascript:;" class="tw-block tw-no-underline tw-text-sm tw-text-title-color type-heading-font-family lg:tw-text-snippet-font-size tw-tracking-snippet-letter-spacing tw-leading-snippet-line-height ${
                globalConfig.type_snippet_text_uppercase_on ? 'tw-uppercase' : ''
            } lg:tw-transition-opacity lg:tw-duration-300 lg:hover:tw-opacity-60">`;
            empty_html += 'Product Title</a></h3>';
            empty_html += '<div class="tw-mt-2.5 tw-text-0 tw-leading-none product-snippet__price-wrapper">';
            empty_html += `<div class="tw-inline-block tw-mr-2 tw-max-w-full tw-truncate tw-text-sm tw-text-price-color lg:tw-text-price-font-size ${
                globalConfig.type_price_same_with === 'heading' ? 'type-heading-font-family' : 'type-text-font-family'
            }>`;
            empty_html +=
                `<span class="money symbol-price" data-price="88.88">${ 
                    formatPrice(currencyRate, 88.88) 
                }</span></div>`;
            empty_html += `<del class="tw-inline-block tw-max-w-full tw-truncate tw-text-sm tw-text-compare-at-price-color lg:tw-text-price-font-size ${
                globalConfig.type_price_same_with === 'heading' ? 'type-heading-font-family' : 'type-text-font-family'
            } money symbol-price" data-price="99.99">`;
            empty_html += `${formatPrice(currencyRate, 99.99)  }</del>`;
            empty_html += '</div>'; //这里可能需要折扣信息

            empty_html += '</div>';
        }
        $(`.collection_products-${id}-cover`).after(empty_html);
    }

    //     css
    // eslint-disable-next-line camelcase
    const layout = data.layout_setting;
    const sliderContentCss = `
     .collection_products-${id}-container{
            max-width: ${layout.max_container_width ? layout.max_container_width : '1320'}px;
            padding-top:${layout.padding.top * 0.6}px;
            padding-bottom:${layout.padding.bottom * 0.6}px;
        }
        .collection_products-${id}-cover{
            padding-bottom: ${data.setting.image.image ? '73.003%' : 'unset'};

        }
        @media (min-width: 960px) {
            .collection_products-${id}-container{
                padding-top:${layout.padding.top}px;
                padding-right:${layout.padding.right}px;
                padding-bottom:${layout.padding.bottom}px;
                padding-left:${layout.padding.left}px;
            }
            .collection_products-${id}-cover{
                padding-bottom: unset;
            }
        }
        .tw-grid{
            display: -ms-grid;
        }
        .tw-grid-cols-2{
            -ms-grid-columns: 1fr 1fr;
        }
        @media (min-width: 960px) {
            .lg\\:tw-grid-cols-4 {
                -ms-grid-columns: 1fr 1fr 1fr 1fr;
            }
        }
        .tw-col-span-2{
            -ms-grid-column-span: 2;
        }
        .collection_products_other{
            -ms-grid-column: 1;
        }
  `;

    addStylesToDocument(sliderContentCss);
});
