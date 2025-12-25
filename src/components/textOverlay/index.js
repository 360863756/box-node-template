import $ from 'jquery';
import { addStylesToDocument } from '@/util/util';


// 使用函数来添加响应式样式
const init = () => {

    const { data,id } = window.textOverlaySetting;


    const height = data.setting.type === 'fixed' ? data.setting.pc_image_height : `calc( 100vh - var(--header-height,"0px") )`;

    const mobileHeight = data.setting.type === 'fixed' ? data.setting.mobile_image_height : `calc( 100vh - var(--mobile-header-height,"0px") )`;

    const sliderContentCss = `
     @media (min-width: 960px) {
           [data-section-id='${id}'] .overlay_text_container {
                max-width: ${data.setting.max_container_width}px;
            }
           [data-section-id='${id}'] .overlay_text_sub_title {
                letter-spacing: 4px;
            }
           [data-section-id='${id}'] .overlay_text_title {
                font-size: 46px;
                color: ${data.color.title_color};
            }
           [data-section-id='${id}'] .overlay_text_section {
                height: ${height}px;
            }
     }
     
     @media (max-width: 960px) {
        [data-section-id='${id}'] .overlay_text_section .overlay_text_title {
            font-size: 20px;
            color:${data.color.title_color};
        }
        [data-section-id='${id}'] .overlay_text_section .overlay_text_sub_title {
            letter-spacing: 2px;
        }
        [data-section-id='${id}'] .overlay_text_section {
            height: ${mobileHeight}px;
        }
       [data-section-id='${id}']  .overlay_text_section .overlay_text_container {
            width: calc(100% - 130px);
        }
    }
   [data-section-id='${id}']  .overlay_text_btn {
            color: ${data.color.btn_text_color};
            background-color: ${data.color.btn_bg_color};
            border: 1px solid ${data.color.btn_border_color};
        }
    [data-section-id='${id}'] .overlay_description > p:first-child {
            margin-top: 0;
        }
    [data-section-id='${id}'] .overlay_description > p:last-child {
            margin-bottom: 0;
        }
  `;

    addStylesToDocument(sliderContentCss);
};

$(() => {
    init();
});
