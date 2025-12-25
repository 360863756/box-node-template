import $ from 'jquery';
import { addStylesToDocument } from '@/util/util';


// 使用函数来添加响应式样式
const init = () => {

    const { data, id,globalConfig } = window.fashionSetting;
    const {padding} = data.layout_setting;
    const  {color} = data;

    const sliderContentCss = `
        .fashion_graphic-${id}-container{
            max-width:${data.layout_setting.max_container_width || '1320'}px;
            padding-top:${padding.top * 0.6}px;
            padding-bottom:${padding.bottom * 0.6}px;
        }
        .fashion_graphic-${id}-title:after{
            content: '';
            position: absolute;
            left: 0;
            bottom: -10px;
            width: 48px;
            height: 3px;
            background: ${color.color_title_text};
        }
        .fashion_graphic-${id}-image:after{
            content: '';
            width: 80%;
            height: 75%;
            background: ${color.color_image_bg}; 
            position: absolute;
            bottom: -8px;
            right:${data.setting.layout === 'image_position_left' ? '0' : '-8px'};
            left:${data.setting.layout === 'image_position_left' ? '-8px' : 'auto'};
            border-radius: ${globalConfig.general_style === 'round' ? 'var(--rounded-lg)' : '0'};
        }
        @media (min-width: 960px) {
            .fashion_graphic-${id}-container{
                padding-top:${padding.top}px;
                padding-right:${padding.right}px;
                padding-bottom:${padding.bottom}px;
                padding-left:${padding.left}px;
            }
            .fashion_graphic-${id}-title{ 
                font-size: 46px;
            }
            .fashion_graphic-${id}-title:after{
                width: 100px;
                bottom: -24px;
            }
            .fashion_graphic-${id}-image:after{
                right:${data.setting.layout === 'image_position_left' ? '0' : '-32px'};
                left:${data.setting.layout === 'image_position_left' ? '-32px' : 'auto'};
                bottom: -32px;
            }
        }
  `;

    addStylesToDocument(sliderContentCss);
};

$(() => {
    init();
});
