import '@/assets/css/tailwind.css';
import '@/util/jqueryEx';
import '@/util/imgLazy';

import { addStylesToDocument } from '@/util/util';


const initStyle = (collectionListSetting) => {
    // eslint-disable-next-line camelcase
    const { layout: layoutSetting } = collectionListSetting.data;

    // eslint-disable-next-line camelcase
    const maxWidth = layoutSetting.max_width ? layoutSetting.max_width : 1320;
    const collectionListCss = `
    .container${collectionListSetting.id}{
      max-width:${maxWidth}px;
      padding-top:${collectionListSetting.padding.padding_top * 0.6 }px;
      padding-bottom:${collectionListSetting.padding.padding_bottom * 0.6 }px;
  }
  .title${collectionListSetting.id} {
      color:${collectionListSetting.data.color.title_color};
  }
  .sub_title${collectionListSetting.id} {
      color:${collectionListSetting.data.color.sub_title_color};
  }
  @media (min-width: 960px) {
      .container${collectionListSetting.id}{
          padding-top:${collectionListSetting.padding.padding_top}px;
          padding-bottom:${collectionListSetting.padding.padding_bottom}px;
          padding-left:${collectionListSetting.padding.padding_left}px;
          padding-right:${collectionListSetting.padding.padding_right}px;
      }
      .content${collectionListSetting.id}{
          grid-row-gap: ${collectionListSetting.data.setting.spacing};
          row-gap: ${collectionListSetting.data.setting.spacing};
          grid-column-gap: ${collectionListSetting.data.setting.spacing};
          column-gap: ${collectionListSetting.data.setting.spacing};
      }
      .columns${collectionListSetting.id}2 a{
          margin-top:1.75rem;
      }
      .title${collectionListSetting.id}.title${collectionListSetting.id} {
          font-size: ${collectionListSetting.data.title.title_font_size}px;
          letter-spacing: ${collectionListSetting.data.title.title_letter_spacing}px;
          line-height: ${collectionListSetting.data.title.title_line_height};
      }
      .sub_title${collectionListSetting.id}.sub_title${collectionListSetting.id} {
          font-size: ${collectionListSetting.data.subTitle.sub_title_font_size}px;
          letter-spacing: ${collectionListSetting.data.subTitle.sub_title_letter_spacing}px;
      }
  }
`;

    addStylesToDocument(collectionListCss);
};

document.addEventListener('DOMContentLoaded', () => {
    window.collectionListSettings.forEach((collectionListSetting) => {
        initStyle(collectionListSetting);
    });
});