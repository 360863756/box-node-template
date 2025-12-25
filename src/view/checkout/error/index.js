import '@/assets/css/checkout_set.css';
import '@/assets/css/iconfont.css';
import './index.css';
import '@/util/countries';
import '@/util/lazy-load';
import $ from 'jquery';
import { getRemainTime } from '@/api/modules/upsell';

try {
    const $mask = document.getElementById('loading-mask');
    $mask.classList.add('shown');
    setTimeout(() => {
        $mask.parentNode.removeChild($mask);
    }, 200);
} catch {
    //
}

if (typeof Promise === 'undefined' || typeof fetch === 'undefined') {
    const s = document.createElement('script');
    s.src = 'https://polyfill.io/v3/polyfill.min.js?features=fetch%2CPromise';
    document.getElementsByTagName('head')[0].appendChild(s);
}

window.addEventListener('DOMContentLoaded', () => {}, false);

$(() => {
    function getParams(variable) {
        const q = window.location.search.substring(1);
        const r = q.split('&');
        if (!r) {
            return false;
        }
        for (let i = 0; i < r.length; i++) {
            const pair = r[i].split('=');
            if (pair[0] === variable) {
                return pair[1];
            }
        }
        return false;
    }

    const type = getParams('code');
    const errorDicts = [
        $('.msg-div').html(),
        window.pay_error_msg_2,
        window.pay_error_msg_3,
        window.pay_error_msg_4?.split('<b></b>').join(window.all_email_address),
        window.payment_failed,
    ];
    $('.msg-div').html(errorDicts[+type - 1]);
    if (type === 5) {
        $('.payment-shipping').remove();
        $('.payment-info').css('border-bottom', 'none').find('.payment-info__token').css('margin-bottom', '0');
    }
});

try {
    $(() => {
        const isIOSInstagram = navigator.userAgent.match(/instagram/i) && /iPad|iPhone|iPod/.test(navigator.userAgent);
        if (isIOSInstagram) {
            window.addEventListener('scroll', () => {
                if ($('.header__wrapper').css('position') === 'fixed') {
                    $('.header__wrapper').addClass('fixed');
                } else {
                    $('.header__wrapper').removeClass('fixed');
                }
            });
            $('head').append(
                '<style>@media(max-width: 320.02px) {#atc-modal .modal-content {padding:40px 0;} .header__wrapper.fixed { padding-top: 40px; }}</style>'
            );
        }

        if ($._data(document).events) {
            const h = $._data(document).events.click.filter(
                (n) => n.handler.toString().indexOf('dj.common.product.select') !== -1
            );
            h.length && $(document).off('click', h[0].handler);
            $(document).on('click', '[data-product-id]:not(.modal)', (event) => {
                const id = $(event.target).data('product-id');
                if (!id) return;
                const url = $(event.target).data('product-url');
                const variantsId = $(event.target).data('product-variants-id');
                const variants = $(event.target).data('product-variants');
                const product = $(event.target).data('product');
                $(document).trigger('dj.common.product.select', {
                    id,
                    url,
                    variantsId,
                    variants,
                    product,
                });
                event.stopPropagation();
                event.preventDefault();
            });
        }
    });

    document.addEventListener('lazyloaded', (e) => {
        const { target } = e;
        if (!e.target || !e.target.classList.contains('sep-lazyload') || !e.target.currentSrc) return;
        const m = target.currentSrc.match(/_(\d+)\./);
        if (!m || !m[1] || target.getAttribute('width')) return;
        const img = document.createElement('img');
        img.onload = function () {
            target.setAttribute('width', Math.min(this.naturalWidth, m[1]));
        };
        img.src = target.currentSrc;
    });
} catch (e) {
    /* empty */
}

async function getCurrentTime() {
    const marketing = window.thank_settings.marketing;

    const res = await getRemainTime({
        token: window.thank_settings.orderObj.OrderToken,
        event_time: marketing.countdown_on ? marketing.countdown_date : '',
    });
    if (res.no === 0) {
        window.countdown_date = res.data;
    }
}

getCurrentTime().then();
