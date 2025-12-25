import $ from 'jquery';
import { addStylesToDocument } from '@/util/util';


// 使用函数来添加响应式样式
const init = () => {
    // eslint-disable-next-line camelcase
    const { layout_setting } = window.textIconSetting.data;
    const { globalConfig } = window.textIconSetting;

    // eslint-disable-next-line camelcase
    const paddingTopValue = `calc(${layout_setting.padding.top}px * 0.6)`;
    // eslint-disable-next-line camelcase
    const paddingBottomValue = `calc(${layout_setting.padding.bottom}px * 0.6)`;
    // eslint-disable-next-line camelcase
    const maxWidth = layout_setting.max_container_width ? layout_setting.max_container_width : globalConfig.general_layout_width;
    const sliderContentCss = `
      @media (max-width: 960px) {
            .icon_text .icon_text_container {
                padding-top: ${paddingTopValue};
                padding-bottom: ${paddingBottomValue};
                padding-left: 20px;
                padding-right: 20px;
            }
       }
       
       @media (min-width: 960px) {
            .icon_text .icon_text_container {
                max-width:${maxWidth}px;
                padding-top: ${layout_setting.padding.top}px;
                padding-bottom: ${layout_setting.padding.bottom}px;
                padding-left: ${layout_setting.padding.left}px;
                padding-right: ${layout_setting.padding.right}px;
            }
        }
        
        .icon_text .tw-grid{
            display: -ms-flexbox;
            justify-content: space-between;
        }
  `;

    addStylesToDocument(sliderContentCss);
};

$(() => {
    init();
});
