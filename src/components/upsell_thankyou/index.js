import $ from 'jquery';
// eslint-disable-next-line import/extensions,camelcase
import zx_components_sdk from '@/util/zx_components_sdk.cjs.js';
import '@/util/swiper.min';
import '@/assets/css/zx_components.min.css';
import '@/assets/css/swiper.min.css';
import './index.css';
import { createOrderInfo, getProductList } from '@/api/modules/upsell';
// eslint-disable-next-line import/no-extraneous-dependencies
import Toast from 'awesome-toast-component';

let productLists = [];
let CurrentSwiper;

const { Select, InputNumber } = zx_components_sdk;

// 宏
const macro = window.thank_settings.macro;

const { product_num } = window.thank_settings.recommend;

const swiperPreview = Number(product_num);

function initSwiper() {
    const isMobile = document.documentElement.clientWidth < 760;
    const isIPad = !isMobile && document.documentElement.clientWidth < 1100;
    const isPC = !isMobile;
    let config;

    if (isMobile) {
        config = {
            slidesPerView: swiperPreview === 4 ? 2 : swiperPreview,
            slidesPerColumn: swiperPreview === 4 ? 2 : 1,
            slidesPerGroup: 1,
            spaceBetween: 25,
            centeredSlides: productLists.length < 3,
            centeredSlidesBounds: productLists.length < 3,
            nextButton: '.swiper-button-next',
            prevButton: '.swiper-button-prev',
        };
    } else if (isIPad) {
        config = {
            slidesPerView: swiperPreview === 4 ? 2 : swiperPreview,
            slidesPerColumn: swiperPreview === 4 ? 2 : 1,
            slidesPerGroup: 1,
            centeredSlides: productLists.length < 3,
            centeredSlidesBounds: productLists.length < 3,
            nextButton: '.swiper-button-next',
            spaceBetween: 25,
            prevButton: '.swiper-button-prev',
        };
    } else {
        config = {
            slidesPerView: swiperPreview,
            slidesPerGroup: 1,
            slidesPerColumn: 1,
            roundLengths: true,
            nextButton: '.swiper-button-next',
            prevButton: '.swiper-button-prev',
        };
    }
    CurrentSwiper = new Swiper('.container-swiper', config);
}

const { product_recommend_list, max_product_num } = window.thank_settings.recommend;
const orderInfo = window.thank_settings.orderObj;
const currencyRate = window.thank_settings.currencyRate;

async function getProductInfo() {
    const { data } = await getProductList({
        recommend_id: product_recommend_list,
        token: orderInfo.OrderToken,
        page: 1,
        per_page: 99,
    });
    if (data) {
        productLists = data.list;

        if (max_product_num < data.list.length) {
            productLists = data.list.slice(0, max_product_num);
        } else {
            productLists = data.list;
        }

        if (data.show) {
            const button = document.querySelector('.container-Guess_btn');
            if (button) {
                button.style = '';
            }
        }

        let swiperItemElem = '';
        let selectIdList = [];
        let imageList = [];
        let titleList = [];
        let selectData = [];
        let numberInputIdList = [];

        productLists.forEach(function (item, index) {
            swiperItemElem += `
                    <div class="swiper-slide container-swiper-item ">
                        <div class="container-swiper-item_image" id="image_href_${item.ID}" data-url="${item.URL}">
                            <img class="defaultImage_${item.ID}" id="defaultImage_${item.ID}" src="${
                item.MainImage[0].Url
            }" alt="">
                        </div>
                        <div class="container-swiper-item_title" id="title_href_${item.ID}" data-url="${item.URL}">${
                item.Name
            }</div>
                        <div class="container-swiper-item_select" id="swiperItem_select_${item.ID}"></div>
                        <div class="container-swiper-item_numberInput" id="swiperItem_numberInput_${item.ID}"></div>
                        <div class="container-swiper-item_payment" id="swiperItem_payment_${item.ID}">${
                currencyRate.Symbol
            }<span id="Price_${item.ID}">${item.Price.toFixed(2)}</span></div>
                        <div class="container-swiper-item_buyNow" id="swiperItem_btn_${item.ID}" data-domain="${
                item.Domain
            }" data-uniqueid="${item.UniqueID}" data-id="${item.ID}" >${macro.shop_buy_now}</div>
                    </div>
                `;

            let selectId = `#swiperItem_select_${item.ID}`;
            let selectDefaultImage = `#defaultImage_${item.ID}`;
            let defaultProduct;

            if (item.Variations) {
                selectData = item.Variations.map(function (aria) {
                    return {
                        value: aria.UniqueID,
                        label: aria.AttrName,
                        image: aria.MainImage.length && aria.MainImage[0].Url,
                        price: aria.Price,
                    };
                });
                // default
                item.Variations.forEach(function (v) {
                    if (v.InListing) {
                        defaultProduct = v.UniqueID;
                    }
                });
            } else {
                selectData = [];
                defaultProduct = '';
            }

            selectIdList.push({
                ID: item.ID,
                id: selectId,
                data: selectData,
                selected: defaultProduct || '',
            });

            const inputId = `#swiperItem_numberInput_${item.ID}`;
            numberInputIdList.push({
                id: inputId,
            });

            imageList.push(`#image_href_${item.ID}`);
            titleList.push(`#title_href_${item.ID}`);
        });
        $('.container-swiper .swiper-wrapper').html(swiperItemElem);

        // select
        let VariationsLIst = productLists.map(function (product) {
            return product.Variations || [];
        });

        // select
        initSelect(selectIdList);
        // input
        initNumberInput(numberInputIdList);
        setTimeout(() => {
            initSwiper();
        }, 0);
        // image
        imageList.forEach(function (img) {
            $(img).on('click', function (e) {
                e.stopPropagation();
                window.location.href = $(this).data('url');
            });
        });

        // title
        titleList.forEach(function (img) {
            $(img).on('click', function (e) {
                e.stopPropagation();
                window.location.href = $(this).data('url');
            });
        });

        // btn
        $('.container-swiper-item_buyNow').on('click', function () {
            const ID = $(this).data('id');
            const uniqueID = $(this).data('uniqueid');
            const product = [];
            const selectID = `#swiperItem_select_${ID}`;
            const inputID = `#swiperItem_numberInput_${ID}`;

            // get product_unique_id
            let product_unique_id = '';

            if (selectInstances[selectID]) {
                product_unique_id = selectInstances[selectID].getValue();
            } else {
                product_unique_id = uniqueID;
            }

            // get quantity
            const quantity = Number(inputInstances[inputID].getValue());
            product.push({
                product_unique_id,
                quantity,
                domain: $(this).data('domain'),
            });
            // order
            createOrder(product);
        });
    }
}

function checkProductUniqueIdExists(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (!arr[i].product_unique_id) {
            return true; // 如果 product_unique_id 为空，则返回 true
        }
    }
    return false; // 如果所有的 product_unique_id 都不为空，则返回 false
}

const checkoutsConfig = window.thank_settings.checkout;

async function createOrder(product) {
    const hasEmptyProductUniqueId = checkProductUniqueIdExists(product);
    if (hasEmptyProductUniqueId) {
        const addToCardTip = macro.addToCardTip;
        new Toast(addToCardTip, {
            timeout: 2000,
            position: 'top',
        });
        return;
    }
    // const btnColor = checkoutsConfig.checkout_button_background_color.replace('#', '');
    const dataParams = {
        recommend_id: product_recommend_list,
        order_token: orderInfo.OrderToken,
        product_infos: product,
        style: {},
    };

    const res = await createOrderInfo(dataParams);
    if (res.no) {
        new Toast(res.data, {
            timeout: 2000,
            position: 'top',
        });
        return;
    }
    window.location.href = res.data;
}

const selectInstances = {};

function initSelect(list) {
    list.forEach(function (item) {
        if (item.data.length) {
            const instance = new Select({
                data: item.data,
                defaultValue: item.selected,
            });
            if (item.selected) {
                const defaultSelect = item.data.filter(function (selectId) {
                    return selectId.value === item.selected;
                });
                $(`#defaultImage_${item.ID}`).attr('src', defaultSelect[0].image);
            }

            selectInstances[item.id] = instance;

            instance.init(item.id);

            instance.subscribe(function (e) {
                const currentSelect = item.data.filter(function (selectId) {
                    return selectId.value === e;
                });
                if (currentSelect.length) {
                    $(`#defaultImage_${item.ID}`).attr('src', currentSelect[0].image);
                    $(`#Price_${item.ID}`).text(currentSelect[0].price);
                }
            });
        } else {
            $(item.id).css('height', '40px');
        }
    });
}

const inputInstances = {};

function initNumberInput(list) {
    list.forEach(function (item) {
        const instance = new InputNumber({
            min: 1,
        });

        instance.init(item.id);
        inputInstances[item.id] = instance;

        instance.subscribe(function (e) {
            // console.log(`Value of ${item.id}:`, e)
        });
    });
}

function secondsToTimeFormat(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds
        .toString()
        .padStart(2, '0')}`;
}

const isShowCountDown = window.thank_settings.marketing.countdown_on;
let countDownTimer;

function setCountdownEndTime(seconds) {
    if (seconds <= 0) {
        sessionStorage.setItem('countdownEndTime' + orderInfo.OrderToken, seconds);
    } else {
        const endTime = Date.now() + seconds * 1000;
        sessionStorage.setItem('countdownEndTime' + orderInfo.OrderToken, endTime.toString());
    }
}

function getCountdownEndTime() {
    const endTime = sessionStorage.getItem('countdownEndTime' + orderInfo.OrderToken);
    return parseInt(endTime);
}

function handleEnd() {
    const countdown = $('#countdown');
    const originalTexts = countdown.text();
    const replaceText = isShowCountDown ? ' 00:00:00 ' : '';
    const newTexts = originalTexts.replace('<Countdown>', replaceText);
    countdown.html(newTexts);
    clearTimeout(countDownTimer);
}

function displayCountdown() {
    const countdown = $('#countdown');

    const endTime = getCountdownEndTime();
    if (endTime && endTime !== -1) {
        const currentTime = Date.now();
        const timeLeft = endTime - currentTime;

        if (timeLeft > 0) {
            const secondsLeft = Math.floor(timeLeft / 1000);
            // console.log(`倒计时剩余时间：${secondsToTimeFormat(secondsLeft)} 秒`);
            const timeCount = secondsToTimeFormat(secondsLeft);
            if ($('#countDown').length) {
                $('#countDown').text(timeCount);
            } else {
                const originalText = $('#countdown').text();
                const newText = originalText.replace('<Countdown>', '<span id="countDown">' + timeCount + '</span>');
                $('#countdown').html(newText);
            }
        } else {
            handleEnd();
        }

        countDownTimer = setTimeout(displayCountdown, 1000);
    } else {
        handleEnd();
    }
}

function selectElements(activeValue) {
    const isMobile = document.documentElement.clientWidth < 760;
    const isIPad = !isMobile && document.documentElement.clientWidth < 1100;
    const isPC = !isMobile;

    const newArr = productLists;
    if ((isMobile || isIPad) && swiperPreview === 4) {
        const startIndex = activeValue * 2;
        const endIndex = startIndex + swiperPreview;
        return productLists.slice(startIndex, endIndex);
    } else {
        return productLists.slice(activeValue, activeValue + swiperPreview);
    }
}

function initBuyAll() {
    $('.container-Guess_btn').on('click', async function () {
        const activeIndex = CurrentSwiper.activeIndex;
        const currentProduct = selectElements(activeIndex).map(function (item) {
            return item.ID;
        });
        const currentProductLists = [];

        currentProduct.forEach(function (item) {
            const selectID = `#swiperItem_select_${item}`;
            const inputID = `#swiperItem_numberInput_${item}`;
            const btnID = `#swiperItem_btn_${item}`;

            // get product_unique_id
            let product_unique_id = '';
            if (selectInstances[selectID]) {
                product_unique_id = selectInstances[selectID].getValue();
            } else {
                product_unique_id = $(btnID).data('uniqueid');
            }

            // get quantity
            const quantity = Number(inputInstances[inputID].getValue());

            currentProductLists.push({
                product_unique_id,
                quantity,
                domain: $(btnID).data('domain'),
            });
        });
        // order
        await createOrder(currentProductLists);
    });
}

$(window).on('resize', function () {
    if (CurrentSwiper) {
        CurrentSwiper.destroy(true, true);
        initSwiper();
    }
});

$(async () => {
    await getProductInfo();
    initBuyAll();

    if (getCountdownEndTime()) {
        displayCountdown();
    } else {
        const countdownDate = Number(window.countdown_date);
        setCountdownEndTime(countdownDate);
        displayCountdown();
    }
});
