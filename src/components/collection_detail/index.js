import $ from 'jquery';
import { formatPrice } from '@/util/util'
import './index.css';
import '@/util/jqueryEx';


$(function () {

    function getUrlParam() {
        try {
            var urlStr = window.location.pathname.match('[^/]+(?!.*/)')[0];
            if (urlStr != null) return unescape(urlStr);
            return null;
        } catch (error) {
            return "";
        }
    }
    var list = [];
    var sort_by = "manual";
    var loading = false;
    var hasMore = true;
    var params = {
        per_page: 12
    };
    var page = 1;
    var scrollPosition = 0; // 滚动位置
    var stickyTop = undefined; // 侧边栏top
    try {
        list = window.RENDER_DATA.categories || [];
        sessionStorage.setItem("categories", JSON.stringify(list));
    } catch (error) {
        try {
            list = JSON.parse(sessionStorage.getItem("categories"));
        } catch (error) {
            list = [];
        }
    }
    var categories = [];
    var category = getUrlParam();
    for (var i = 0; i < list.length; i++) {
        if(list[i].Hidden == false){
            categories.push(list[i]);
            if(list[i].ID === parseInt(category)){
                $(".collection__title").html(list[i].Name);
            }
        }
    }
    var _html = '';
    for(var i = 0; i < categories.length; i++){
        var item = categories[i];
        var _css = i != 0 ? "tw-mt-4" : "";
        var _css1 = i != 0 ? "tw-mt-3" : "";
        _html += '<li class="category-item tw-text-text-color tw-text-text-font-size type-text-font-family '+_css+'" data-id="'+item.ID+'">';
        _html += '<a class="tw-leading-1.3 tw-tracking-normal tw-block lg:hover:tw-opacity-40 tw-text-current tw-no-underline '+_css1+'" href="/categories/'+item.ID+'">';
        _html += item.Name;
        _html += '</a></li>';
    }
    $("#ur_categories").html(_html);
    if (category != null && category.length > 0 && category != "preview") {
        var allProduct = {};
        try {
            allProduct = window.RENDER_DATA.categoryProducts;
            $('.collection_count').html(allProduct.total + " " + window.macroValue.search_results_number);
            $('.collection_count').removeClass("tw-opacity-0");
        } catch (error) {
            allProduct = null;
        }
        if(allProduct){
            if(allProduct.list.length > 0){
                $("#collection__none").addClass("tw-hidden");
            }else{
                $("#collection__none").removeClass("tw-hidden");
            }
            assembleProducts(allProduct.list);
        }
    } else {
        getProducts(list[0].ID);
    }
    function getProducts(_id) {
        $.get("/listOneCategory?ID=" + _id, function(data) {
            var products = data.Products;
            if(products.length > 0){
                $("#collection__none").addClass("tw-hidden");
            }else{
                $("#collection__none").removeClass("tw-hidden");
            }
            assembleProducts(products);
        },"json");
    }
    function assembleProducts(products){
        var ix = 1;
        for(var i = 0; i < products.length; i++){
            var tmpl = "";
            var item = products[i];//.Product;
            var img_src = item.Images[0].Url;
            var img_src1 = item.Images.length == 1 ? item.Images[0].Url:item.Images[1].Url;
            ix = ix > 4 ? 1 : ix;
            var gc = "-ms-grid-row: "+Math.ceil((i+1)/4)+";-ms-grid-column: " + ix + ";";
            tmpl += `<div class="tw-flex tw-flex-wrap  ${window.RENDER_DATA.settings.product_quick_view_on ? 'tw-relative tw-pb-14 tw-h-full tw-box-border' : ''} tw-text-${window.RENDER_DATA.settings.product_layout}" data-track-id="` +item.ID+'" style="'+gc+'">';
            tmpl += '<a href="' + item.URL + '"';
            tmpl += `class="tw-relative tw-block tw-overflow-hidden tw-w-full ${window.RENDER_DATA.settings.general_style == "round" ? 'tw-rounded-lg' : ''} product-snippet__img-wrapper product-snippet__img-hover common__img-wrapper_lazy" style="padding-bottom: 100%;">`;
            tmpl += '<img src="'+img_src+'" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover '+ (window.RENDER_DATA.settings.general_style == "round" ? 'tw-rounded-lg' : '') +' lazyload" data-sizes="auto" data-src="'+img_src+'">';
            tmpl += '<img src="'+img_src1+'" class="tw-absolute tw-inset-0 tw-m-auto tw-w-full tw-h-full tw-object-cover tw-invisible ' + (window.RENDER_DATA.settings.general_style == "round" ? 'tw-rounded-lg' : '') + ' lazyload" data-sizes="auto" data-src="'+img_src1+'">';
            if (window.RENDER_DATA.settings.product_label_discount_on) {
                if(item.OriginalPrice > item.Price){
                    tmpl += '<div style="background-color:'+ window.RENDER_DATA.settings.color_button_bg +' !important;color:' + window.RENDER_DATA.settings.color_button_text + ' !important;" class="tw-absolute tw-top-2 tw-left-2 lg:tw-top-4 lg:tw-left-4 tw-uppercase tw-leading-4 lg:tw-leading-5 tw-tracking-tight tw-text-xs tw-px-1 tw-bg-discount-label-bg-color tw-text-discount-label-text-color ' + (window.RENDER_DATA.settings.general_style == "round" ? 'tw-rounded-full' : '') + ' product-info__label product-info__header_tag">';
                  if (window.RENDER_DATA.settings.product_label_discount_format == "percentage" || window.RENDER_DATA.settings.product_label_discount_format == "percentage") {
                    tmpl += "-" + item.SavePercent;
                  } else if (window.RENDER_DATA.settings.product_label_discount_format === "amount" || window.RENDER_DATA.settings.product_label_discount_format === "amount") {
                    tmpl += window.macroValue.shop_product_off + '<span class="money symbol-price" data-price="'+item.SavePrice+'">'+formatPrice(window.RENDER_DATA.currencyRate, item.SavePrice)+'</span>'
                  }
                  tmpl += '</div>'
                }
            }
            tmpl += '</a>';
            tmpl += '<h3 class="tw-w-full tw-m-0 tw-p-0 tw-mt-5 product-snippet__title-normal dj_skin_product_list_title">';
            tmpl += '<a href="' + item.URL + '"';
            tmpl += 'class="tw-w-full tw-block tw-no-underline tw-text-sm tw-text-title-color type-heading-font-family lg:tw-text-snippet-font-size tw-tracking-snippet-letter-spacing tw-leading-snippet-line-height '+ (window.RENDER_DATA.settings.type_snippet_text_uppercase_on ? 'tw-uppercase' : '') +' lg:tw-transition-opacity lg:tw-duration-300 lg:hover:tw-opacity-60">';
            tmpl += item.Name + '</a></h3>';
            if(item.SubTitle && item.SubTitle.length > 0){
                tmpl += '<h4 class="tw-w-full tw-m-0 tw-p-0 product-snippet__title-normal dj_skin_product_list_title dj_skin_product_list_subtitle">';
                tmpl += '<a href="' + item.URL + '"';
                tmpl += 'class="tw-block tw-no-underline tw-text-title-color type-heading-font-family tw-text-xs tw-tracking-snippet-letter-spacing tw-leading-snippet-line-height '+ (window.RENDER_DATA.settings.type_snippet_text_uppercase_on ? 'tw-uppercase' : '') +' lg:tw-transition-opacity lg:tw-duration-300 lg:hover:tw-opacity-60">';
                tmpl += item.SubTitle + '</a></h4>';
            }
            tmpl += '<div class="tw-flex tw-items-end tw-flex-1 tw-mt-2.5 tw-text-0 tw-leading-none product-snippet__price-wrapper">';
            tmpl += '<div class="tw-inline-block tw-mr-2 tw-max-w-full tw-truncate tw-text-price-color tw-text-sm lg:tw-text-price-font-size ' + (window.RENDER_DATA.settings.type_price_same_with == "heading" ? 'type-heading-font-family' : 'type-text-font-family') + '">';
            if(item.OriginalPrice > item.Price){
              if (window.RENDER_DATA.settings.product_label_discount_format == "percentage") {
                tmpl += window.macroValue.shop_header_from + ' <span class="money symbol-price" data-price="' + item.OriginalPrice + '">' + formatPrice(window.RENDER_DATA.currencyRate, item.OriginalPrice); +'</span>';
              } else {
                tmpl += '<span class="money symbol-price" data-price="' + item.Price + '">' + formatPrice(window.RENDER_DATA.currencyRate, item.Price); +'</span>';
              }
            }else{
              tmpl += '<span class="money symbol-price" data-price="'+item.Price+'">'+formatPrice(window.RENDER_DATA.currencyRate, item.Price);+'</span>';
            }
            tmpl += '</div>';
            if (window.RENDER_DATA.settings.product_label_discount_format == "amount" || window.RENDER_DATA.settings.product_label_discount_format == "amount") {
              if (item.OriginalPrice > item.Price) {
                tmpl += '<del class="tw-inline-block tw-max-w-full tw-truncate tw-text-sm tw-text-compare-at-price-color lg:tw-text-price-font-size ' + (window.RENDER_DATA.settings.type_price_same_with == "heading" ? 'type-heading-font-family' : 'type-text-font-family') + ' money symbol-price" data-price="' + item.OriginalPrice + '">';
                tmpl += formatPrice(window.RENDER_DATA.currencyRate, item.OriginalPrice);
                tmpl += '</del>';
              }
            }
            tmpl += '</div>';
            if (window.RENDER_DATA.isIE) {
            } else {
              if (window.RENDER_DATA.settings.product_quick_view_on) {
                tmpl += '<button type="button"  class="quick-ship-btn-style tw-w-full tw-absolute tw-inset-x-0 tw-bottom-0 tw-text-btn-bg-color tw-bg-transparent tw-border tw-border-btn-bg-color tw-text-btn-font-size tw-tracking-btn-letter-spacing type-text-font-family ' + (window.RENDER_DATA.settings.type_button_text_uppercase_on ? 'tw-uppercase' : '') + ' tw-box-border tw-border-solid tw-outline-none tw-p-0 tw-h-10 tw-text-sm tw-cursor-pointer lg:hover:tw-text-btn-text-color lg:hover:tw-bg-btn-bg-color active:tw-text-btn-text-color active:tw-bg-btn-bg-color disabled:tw-opacity-40 disabled:tw-cursor-not-allowed '+ (window.RENDER_DATA.settings.general_style == "round" ? 'tw-rounded' : '' ) +' quick-shop" data-quick-shop="'+item.ID+'" data-track="quick_shop" data-track-product-id="'+item.ID+'" data-track-product-varitionid="'+item.VaritionID+'">';
                tmpl += window.macroValue.all_quick_shop + '</button>';
              }
            }
            tmpl += '</div>';
            $("#collection_products").append(tmpl);
            ix ++;
        }
    }
    var getFixedTop = function () {
        return $('.header__fixed').length ? $('.header__fixed').outerHeight() : '0';
    }
    $(document).off('scroll.collection').on('scroll.collection',$.throttle(function(){
        var $collection_widget = $('#collection__widget');
        var $collection_widget_content = $('#collection__widget-content');
        var $headerFixed = $('.header__fixed');
        var $collection_sidebar = $('#collection-filter__wrapper > .tw-sticky');
        var isMobile = $(window).width() < window.breakpoint;
        var isHeaderFixed = $('.header__fixed').length;
        var headerBoxShadow = $headerFixed.css('box-shadow') == 'none' ? '' : $headerFixed.css('box-shadow');
        var fixedStyle = 'collection_widget_fixed tw-shadow-5 tw-z-dropdown lg:tw-px-general-layout-spacing';
        var fixedLayout = 'tw-max-w-page tw-mx-auto';
        var scrollTop = $(window).scrollTop();
        var $collection_widget_wrapper = $('#collection__widget-wrapper');
        if ($.isToPageEnd(window.RENDER_DATA.datas.id) && !loading && hasMore) {
            $('body').trigger('track', {eventName: 'scroll_pagination'})
            $(document).trigger("search",{page:++page});
        }
        $collection_widget_wrapper.css('min-height', $collection_widget.outerHeight()+'px');
        // 移动端始终悬浮
        if (isMobile && (scrollTop >= ($collection_widget_wrapper.offset().top - $headerFixed.outerHeight()))) {
            $collection_widget_content.addClass(fixedStyle).css({
                top: getFixedTop()+'px',
            })
            $collection_widget.addClass(fixedLayout);
            isHeaderFixed && $headerFixed.css('box-shadow', 'none');
        } else {
            $collection_widget_content.removeClass(fixedStyle).css({top: 'unset',})
            $collection_widget.removeClass(fixedLayout);
            // isHeaderFixed && $headerFixed.css('box-shadow', headerBoxShadow);
        }
        // 保证PC端左边侧边栏
        if ($('#collection-filter__wrapper').length) {
            var stickyTopValue = getFixedTop() + 30;
            stickyTop = stickyTop == undefined ? stickyTopValue : stickyTop;
            if (scrollTop + stickyTopValue > $('#collection-filter__wrapper').offset().top) { // is sticky
                if ($collection_sidebar.height() + stickyTopValue > $(window).height()) { // overflow
                    var stickyBottomValue = $(window).height() - $collection_sidebar.height() - 40;
                    stickyTop -= scrollTop - scrollPosition;
                    stickyTop = Math.min(Math.max(stickyTop, stickyBottomValue), stickyTopValue);
                } else { // not overflow
                    stickyTop = stickyTopValue;
                }
            }
            scrollPosition = scrollTop;
            $collection_sidebar.css({top: stickyTop+'px'});
        }
    }, 50, 50 ));
    $(document).off("search.collection").on("search.collection",function(e,extraParams){
        loading = true;
        page == 1 ? $.loading.show() : $.loading.show({
            selector: '#collection_products_loading'
        });
        var param_tag = [];
        $(".tag-active").each(function () {
            param_tag.indexOf($(this).data('value')) == -1 && param_tag.push($(this).data('value'));
        });
        var url = "/api/categories/"+category+"/products?"+$.toQuery($.extend({},params,extraParams,{page:page, sort_by:sort_by}));
        $.get(url,function(res){
            var resp = JSON.parse(res);
            var data = resp.data;
            var productArr = data.list;
            hasMore = productArr.length > 0;
            $('#search_end')[!hasMore?'removeClass':'addClass']('tw-hidden');
            if(page ==1){
                $("#collection_products").html("");
                $("#collection__none")[productArr.length == 0?"removeClass":"addClass"]("tw-hidden");
                !hasMore && $('#search_end')['addClass']('tw-hidden');
            }
            assembleProducts(productArr);
        }).always(function(){
            loading = false;
            page == 1 ? $.loading.hide() : $.loading.hide({
                selector: '#collection_products_loading'
            });
            $(document).trigger('product_list.update');
            $(document).trigger('plugin_currency_update');
        });
    }).off('sort.collection').on('sort.collection',function(){
        $('body').toggleClass('is-fixed-sort');
        $('#collection-sort__drawer').find('li').removeClass('tw-opacity-40').end().find('li[value='+sort_by+']').addClass('tw-opacity-40');
    }).off('click.collection').on("click.collection","#collection-sort__drawer li",function(e){
        if (sort_by == $(this).attr('value')) return;
        sort_by = $(this).attr('value');
        $(document).trigger('sort.collection');
        loading || $(document).trigger("search",{page:(page=1)});
    }).on("click.collection",".collection-filter__switch", function(e){
        !$('body').hasClass('is-fixed-tags') && $('body').trigger('track', {eventName: 'filter'})
        $('body').toggleClass('is-fixed-tags');
        $('#collection-filter__drawer').css({top: getFixedTop()+'px'});
    }).on('click.collection',".collection-sort-switch",function(e){
        !$('body').hasClass('is-fixed-sort') && $('body').trigger('track', {eventName: 'sort_by'})
        $('#collection-sort__drawer').css({top: getFixedTop()+'px'});
        $(document).trigger('sort.collection');
    }).off("update.remove_btn").on('update.remove_btn',function(){
        $('.collection-filter-clear[data-toggle]')[$('.tag-active').length ? 'removeClass': 'addClass']('lg:tw-hidden');
    }).trigger('update.remove_btn').on('click.collection',"#collection-sort__drawer,#collection-filter__drawer",function(e){
        if (['collection-sort__drawer','collection-filter__drawer'].indexOf($(e.target).attr('id')) == -1) {
            e.stopPropagation();
        }
    });
})
