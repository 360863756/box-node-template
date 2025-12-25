/* eslint-disable camelcase */
import $ from 'jquery';
import '@/util/jqueryEx';
import { addStylesToDocument } from '@/util/util';
import Swiper from 'swiper';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const pid = window.slideshow.id;
const { setting, slide_content } = window.slideshow;

function intiStyle() {
    let sliderContentCss = '';
    let sliderContentRules = '';

    // eslint-disable-next-line guard-for-in,no-restricted-syntax
    for (const index in slide_content) {
        const item = slide_content[index];
        sliderContentRules += `
          .slider-${pid}-${index}-sub_title {
              color: ${item.md_sub_title_color} !important;
          }

          .slider-${pid}-${index}-title{
              color: ${item.md_title_color} !important;
          }

          .slider-${pid}-${index}-desc{
              color: ${item.md_text_color} !important;
          }

          .slider-${pid}-${index}-btn {
              color: ${item.md_btn_text_color} !important;
              background-color: ${item.md_btn_bg_color} !important;
          }

          .slider-${pid}-content {
              padding:0 80px !important;
          }
      `;
    }

    // 将所有的规则包裹在一个media查询内
    sliderContentCss = `
      @media (max-width: 960px) {
          ${sliderContentRules}
      }
  `;

    addStylesToDocument(sliderContentCss);
}

$(() => {
    const swiper = new Swiper(`.swiper-${pid}`, {
        modules: [Navigation, Autoplay],
        navigation: {
            nextEl: '.custome-swiper-button-next',
            prevEl: '.custome-swiper-button-prev',
        },
        loop: true,
        autoplay: setting.is_auto_play ? { delay: setting.interval * 1000 } : false,
    });

    swiper.on('slideChange', (e) => {
        const $next = $(`.swiper-${pid} .slides-item-${e.activeIndex}`);
        $next.find('.lazy-lazyload').removeClass('lazy-lazyload').addClass('lazyload');
    });

    intiStyle();
});
