import $ from 'jquery';
import { addStylesToDocument } from '@/util/util';

// 使用函数来添加响应式样式
const init = () => {
    // eslint-disable-next-line camelcase
    const { id, layout, color, title, sub_title, description, sub_description } = window.textSetting;

    const paddingTopValue = `calc(${layout.padding.top}px * 0.6)`;
    const paddingBottomValue = `calc(${layout.padding.bottom}px * 0.6)`;
    // eslint-disable-next-line camelcase
    const sliderContentCss = `
     @media (max-width: 960px) {
       #section-${id} .page—text .text_section .text_container {
           padding-top: ${paddingTopValue};
           padding-bottom: ${paddingBottomValue};
           padding-left: 20px;
           padding-right: 20px;
        }
        #section-${id} .page—text .text_section .text_sub_title,
        #section-${id} .page—text  .text_section .text_description,
        #section-${id} .page—text .text_section .text_sub_description{
            font-size: 14px;
        }

        #section-${id}  .page—text .text_section .text_title{
            font-size: 18px;
        }
     }


     #section-${id}  .text_container {
           max-width: ${layout.max_container_width}px;
           padding-top: ${layout.padding.top}px;
           padding-bottom: ${layout.padding.bottom}px;
           padding-left: ${layout.padding.left}px;
           padding-right:${layout.padding.right}px;
     }

    #section-${id}  .text_section {
         background-color:${color.bg_color};
     }

     #section-${id} .text_title{
        color: ${color.title_color};
        font-size:  ${title.title_font_size}px;
        letter-spacing: ${title.title_letter_spacing}px;
        line-height:  ${title.title_line_height};
     }

     #section-${id} .text_sub_title{
        color:  ${color.sub_title_color};
        font-size:  ${sub_title.sub_title_font_size}px;
        letter-spacing: ${sub_title.sub_title_letter_spacing}px;
      }

    #section-${id} .text_description{
            color: ${color.description_color};
            font-size: ${description.description_title_font_size}px;
            letter-spacing:${description.description_letter_spacing}px;
            line-height: ${description.description_line_height};
      }

     #section-${id} .text_sub_description {
            color: ${color.sub_description_color};
            font-size: ${sub_description.sub_description_title_font_size}px;
            letter-spacing:${sub_description.sub_description_letter_spacing}px;
            line-height:${sub_description.sub_description_line_height};
      }

     #section-${id} .text_description > p:first-child,
     #section-${id} .text_sub_description > p:first-child {
       margin-top: 0;
      }

    #section-${id} .text_description > p:last-child,
    #section-${id} .text_sub_description > p:last-child{
         margin-bottom: 0;
       }
  `;
    addStylesToDocument(sliderContentCss);
};

$(() => {
    init();
});
