import $ from 'jquery';
import '@/assets/css/tailwind.css';
import '@/util/jqueryEx';

import { addStylesToDocument, formatPrice } from '@/util/util';



const initStyle = (productListSetting) => {
    // eslint-disable-next-line camelcase
    const { layout: layoutSetting } = productListSetting.data;

    // eslint-disable-next-line camelcase
    const maxWidth = layoutSetting.max_container_width ? layoutSetting.max_container_width : 1320;
    const productListCss = `
    .product_list-${productListSetting.id}-container{
      max-width:${maxWidth}px;
      padding-top:${productListSetting.padding.padding_top * 0.6}px;
      padding-bottom:${productListSetting.padding.padding_bottom * 0.6}px;
    }
  @media (min-width:960px) {
      .product_list-${productListSetting.id}-container{
          padding-top:${productListSetting.padding.padding_top}px;
          padding-right:${productListSetting.padding.padding_right}px;
          padding-bottom:${productListSetting.padding.padding_bottom}px;
          padding-left:${productListSetting.padding.padding_left}px;
      }
      .product_list-${productListSetting.id}-title{
          font-size: ${productListSetting.data.typography.title_font_size}px;
          letter-spacing: ${productListSetting.data.typography.title_letter_spacing}px;
      }
      .product_list-${productListSetting.id}-desc{
          font-size:${productListSetting.data.typography.desc_font_size}px;
          letter-spacing:${productListSetting.data.typography.desc_letter_spacing}px;
          line-height:${productListSetting.data.typography.desc_line_height};
      }
      .product_list-${productListSetting.id}-content{
          grid-column-gap: ${productListSetting.data.setting.spacing};
          column-gap: ${productListSetting.data.setting.spacing};
      }
  }
  `;

    addStylesToDocument(productListCss);
};

const initProductListComponent = (productListSetting) => {
    const settingContent = productListSetting.data.content;
    const settingOption = productListSetting.data.setting;
    const { globalConfig } = productListSetting;
    $(`#${productListSetting.id}_more`).html(window.PRODUCT_LIST_MACRO_VALUE.view_more_products);
    const productInfo = settingContent.collection.content;
    let { products } = settingContent.collection;
    products = JSON.parse(products || '{}');
    let productArr = [];
    if(productInfo instanceof Object){
        productArr = productInfo.Products;
    }else{
        productArr = products.Products || [];
    }
    const maxLen = settingOption.rows * settingOption.columns;
    const maxRow = settingOption.rows;
    const maxColums = settingOption.columns;
    if(maxLen > productArr.length){
        $(`#section-${productListSetting.id} .more_product`).remove();
    }
    const text_layout = `tw-text-${  settingOption.text_layout}`;
    let ms_css = "";
    let _row = 1;
    let _colum = 1;
    for(var i = 0; i < productArr.length; i++){
        if(i > maxLen - 1){
            break;
        }
        ms_css = `-ms-grid-column: ${  _colum  };-ms-grid-row:${  _row  };`;
        if (!!window.ActiveXObject || "ActiveXObject" in window){
            ms_css += 'margin: 0 20px;';
        }
        _colum ++;
        if(_colum > maxColums){
            _colum = 1;
            _row ++;
        }
        var item = productArr[i].Product;
        let _href = `/products/${  encodeURIComponent(item.Name)}`;// + "?productid=" + item.ID
        if(item.VaritionID != 0){
            _href += `?variation=${  item.VaritionID}`;
        }else{
            _href += `?productid=${  item.ID}`;
        }
        if(item.URL.indexOf('/products') >= 0){
            _href = item.URL;
        }
        let _html = `<div class="product-snippet ${globalConfig.product_quick_view_on ? 'tw-relative tw-pb-14 tw-h-full tw-box-border' : ''} tw-text-${globalConfig.product_layout || "left"} ${text_layout}" data-track-id="${item.ID}" style="${ms_css}">`;
        _html += `<a href="${_href}" class="tw-relative tw-block tw-overflow-hidden tw-w-full ${ globalConfig.general_style === "round" ? 'tw-rounded-lg' : ''} product-snippet__img-wrapper ${globalConfig.product_image_hover_on ? 'product-snippet__img-hover' : ''} common__img-wrapper_lazy" style="padding-bottom: 100%;">`;
        _html += `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover ${ globalConfig.general_style == "round" ? 'tw-rounded-lg' : ''} lazyload" `;
        _html += `data-sizes="auto" data-src="${item.Images[0].Url}" alt="${item.Images[0].ALT}">`;
        if (globalConfig.product_image_hover_on) {
            if(item.Images.length >= 2){
                _html += `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover tw-invisible ${globalConfig.general_style == "round" ?'tw-rounded-lg' : ''} lazyload" `;
                _html += `data-sizes="auto" data-src="${item.Images[1].Url}" alt="${item.Images[0].ALT}">`;
            }
        }
        if (globalConfig.product_label_discount_on) {
            if (item.OriginalPrice > item.Price) {
                _html += `<div class="tw-absolute tw-top-2 tw-left-2 lg:tw-top-4 lg:tw-left-4 tw-uppercase tw-leading-4 lg:tw-leading-5 tw-tracking-tight tw-text-xs tw-px-1 tw-bg-discount-label-bg-color tw-text-discount-label-text-color ${ globalConfig.general_style == "round" ? 'tw-rounded-full' : ''} product-info__label product-info__header_tag">`;
                _html += `${window.AllSave  }</div>`;
            }
        }
        _html += '</a>';
        _html += '<h3 class="tw-m-0 tw-p-0 tw-mt-5 product-snippet__title-normal dj_skin_product_list_title">';
        _html += `<a href="${_href}" class="tw-block tw-no-underline tw-text-sm tw-text-title-color type-heading-font-family lg:tw-text-snippet-font-size tw-tracking-snippet-letter-spacing tw-leading-snippet-line-height ${ globalConfig.type_snippet_text_uppercase_on ? 'tw-uppercase' : '' } lg:tw-transition-opacity lg:tw-duration-300 lg:hover:tw-opacity-60">`;
        _html += `${item.Name  }</a></h3>`;
        if(item.SubTitle && item.SubTitle.length > 0){
            _html += '<h4 class="tw-m-0 tw-p-0 product-snippet__title-normal dj_skin_product_list_title dj_skin_product_list_subtitle">';
            _html += `<a href="${  item.URL  }"`;
            _html += `class="tw-block tw-no-underline tw-text-title-color type-heading-font-family tw-text-xs tw-tracking-snippet-letter-spacing tw-leading-snippet-line-height ${ globalConfig.type_snippet_text_uppercase_on ? 'tw-uppercase' : '' } lg:tw-transition-opacity lg:tw-duration-300 lg:hover:tw-opacity-60">`;
            _html += `${item.SubTitle  }</a></h4>`;
        }
        _html += '<div class="tw-mt-2.5 tw-text-0 tw-leading-none product-snippet__price-wrapper">';
        _html += `<div class="tw-inline-block tw-mr-2 tw-max-w-full tw-truncate tw-text-sm tw-text-price-color lg:tw-text-price-font-size ${  globalConfig.type_price_same_with == "heading" ? 'type-heading-font-family' : 'type-text-font-family'  }">`;
        _html += `<span class="money symbol-price" data-price="${item.Price}">${formatPrice(productListSetting.currencyRate, item.Price)}</span></div>`;
        if(item.OriginalPrice > item.Price){
            _html += `<del class="tw-inline-block tw-max-w-full tw-truncate tw-text-sm tw-text-compare-at-price-color lg:tw-text-price-font-size ${  globalConfig.type_price_same_with == "heading" ? 'type-heading-font-family' : 'type-text-font-family'  } money symbol-price" data-price="${item.OriginalPrice}">`;
            _html += formatPrice(productListSetting.currencyRate, item.OriginalPrice);
            _html += '</del>';
        }
        _html += '</div>';//这里可能需要折扣信息
        if (!productListSetting.isIE) {
            _html += `<button type="button" class="tw-w-full tw-absolute tw-inset-x-0 tw-bottom-0 tw-text-btn-bg-color tw-bg-transparent tw-border tw-border-btn-bg-color tw-text-btn-font-size tw-tracking-btn-letter-spacing ${  globalConfig.type_button_same_with == "heading" ? 'type-heading-font-family' : 'type-text-font-family'  }${globalConfig.type_button_text_uppercase_on ? 'tw-uppercase' : ''  } tw-box-border tw-border-solid tw-outline-none tw-p-0 tw-h-10 tw-text-sm tw-cursor-pointer lg:hover:tw-text-btn-text-color lg:hover:tw-bg-btn-bg-color active:tw-text-btn-text-color active:tw-bg-btn-bg-color disabled:tw-opacity-40 disabled:tw-cursor-not-allowed ${  globalConfig.general_style == "round" ? 'tw-rounded' : ''  } quick-shop" data-quick-shop="${item.ID}" data-track="quick_shop" data-track-product-id="${item.ID}" data-track-product-varitionid="${item.VaritionID}">`;
            _html += `${window.PRODUCT_LIST_MACRO_VALUE.all_quick_shop }</button>`;
        }
        _html += '</div>';
        $(`#section-${  productListSetting.id  } .product-other`).append(_html);
    }
    if(productArr.length <= 0){
        $(`#section-${  productListSetting.id  } .more_product`).remove();
        for(var i = 0; i < 6; i++){
            let _html = `<div class="product-snippet ${  globalConfig.product_quick_view_on ? 'tw-relative tw-pb-14 tw-h-full tw-box-border' : ''  } tw-text-${  globalConfig.product_layout || "left " }${text_layout}" data-track-id="0">`;
            _html += `<a href="javascript:;" class="tw-relative tw-block tw-overflow-hidden tw-w-full ${  globalConfig.general_style == "round" ? 'tw-rounded-lg' : ''  } product-snippet__img-wrapper ${  globalConfig.product_image_hover_on ? 'product-snippet__img-hover' : ''  } common__img-wrapper_lazy" style="padding-bottom: 100%;">`;
            _html += `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover ${  globalConfig.general_style == "round" ? 'tw-rounded-lg' : ''  } lazyload" `;
            _html += 'data-sizes="auto" data-src="https://cn.cdn.shoplazza.com/0745b09b31974decc653e9a927fb444c_720x_nw.jpg" alt="">';
            if (globalConfig.product_image_hover_on) {
                _html += `<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABAQMAAAAl21bKAAAABlBMVEXx8fH///8wmV1OAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAACklEQVQImWNgAAAAAgAB9HFkpgAAAABJRU5ErkJggg==" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover tw-invisible ${  globalConfig.general_style == "round" ? 'tw-rounded-lg' : ''  }lazyload" `;
                _html += 'data-sizes="auto" data-src="https://cn.cdn.shoplazza.com/e7ca42376e46eebd6fab67ba8fb0327e_720x_nw.jpg" alt="">'; 
            }
            if (globalConfig.product_label_discount_on) {
                if(item.OriginalPrice > item.Price){
                    _html += `<div class="tw-absolute tw-top-2 tw-left-2 lg:tw-top-4 lg:tw-left-4 tw-uppercase tw-leading-4 lg:tw-leading-5 tw-tracking-tight tw-text-xs tw-px-1 tw-bg-discount-label-bg-color tw-text-discount-label-text-color ${  globalConfig.general_style == "round" ? 'tw-rounded-full' : ''  } product-info__label product-info__header_tag">`;
                    _html += `${window.AllSave  }</div>`;
                }
            }
            _html += '</a>';
            _html += '<h3 class="tw-m-0 tw-p-0 tw-mt-5 product-snippet__title-normal dj_skin_product_list_title">';
            _html += `<a href="javascript:;" class="tw-block tw-no-underline tw-text-sm tw-text-title-color type-heading-font-family lg:tw-text-snippet-font-size tw-tracking-snippet-letter-spacing tw-leading-snippet-line-height ${  global.type_snippet_text_uppercase_on ? 'tw-uppercase' : ''  } lg:tw-transition-opacity lg:tw-duration-300 lg:hover:tw-opacity-60">`;
            _html += 'Product Title</a></h3>';
            _html += '<div class="tw-mt-2.5 tw-text-0 tw-leading-none product-snippet__price-wrapper">';
            _html += `<div class="tw-inline-block tw-mr-2 tw-max-w-full tw-truncate tw-text-sm tw-text-price-color lg:tw-text-price-font-size ${  globalConfig.type_price_same_with == "heading" ? 'type-heading-font-family' : 'type-text-font-family'  }">`;
            _html += `<span class="money symbol-price" data-price="88.88">${formatPrice(productListSetting.currencyRate, 88.88)}</span></div>`;
            _html += `<del class="tw-inline-block tw-max-w-full tw-truncate tw-text-sm tw-text-compare-at-price-color lg:tw-text-price-font-size ${  globalConfig.type_price_same_with == "heading" ? 'type-heading-font-family' : 'type-text-font-family'  } money symbol-price" data-price="99.99">`;
            _html += `${formatPrice(productListSetting.currencyRate, 99.99)  }</del>`;
            _html += '</div>';//这里可能需要折扣信息
            _html += '</div>';
            $(`#section-${  productListSetting.id  } .product-other`).append(_html);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    window.productListSettings.forEach((productListSetting) => {
        initStyle(productListSetting);
        initProductListComponent(productListSetting);
    });
});
