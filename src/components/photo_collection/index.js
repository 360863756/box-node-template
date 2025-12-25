import './index.css';
import { addStylesToDocument } from '@/util/util';

function initializePhotoComponent(photoSetting) {
    const { id } = photoSetting;

    const { max_width, padding } = photoSetting.layout;
    const { space } = photoSetting.data.setting;
    const maxWidth = max_width || 1320;

    const sliderContentCss = `

        .container${id}{
            max-width: ${maxWidth}px;
            padding-top:${padding.top * 0.6}px;
            padding-bottom:${padding.bottom * 0.6}px;
        }

        @media (min-width: 960px) {
            .container${id}{
                padding-top:${padding.top}px;
                padding-bottom:${padding.bottom}px;
                padding-left:${padding.left}px;
                padding-right:${padding.right}px;
            }
            .content${id}{
                grid-row-gap: ${space};
                row-gap: ${space};
                grid-column-gap: ${space};
                column-gap: ${space};
            }
        }

    `;
    addStylesToDocument(sliderContentCss);
}

document.addEventListener('DOMContentLoaded', () => {
    window.photoSettings.forEach((photoSetting) => {
        initializePhotoComponent(photoSetting);
    });
});
