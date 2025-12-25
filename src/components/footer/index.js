import $ from 'jquery';
import { addStylesToDocument } from '@/util/util';
import './index.css';

function InitCss() {
    const { globalConfig } = window.footerSetting;
    const sliderContentCss = `
            [data-section-id="footer"] #input_email_footer_newsletter::-webkit-input-placeholder {
                opacity: 0.4;
                color: ${globalConfig.color_footer_newsletter_text};
                font-size: ${globalConfig.type_text_font_size}px;
            }
            [data-section-id="footer"] #input_email_footer_newsletter::-moz-placeholder {
                opacity: 0.4;
                color: ${globalConfig.color_footer_newsletter_text};
                font-size: ${globalConfig.type_text_font_size}px;
            }
            [data-section-id="footer"] #input_email_footer_newsletter:-ms-input-placeholder  {
                 opacity: 0.4;
                 color: ${globalConfig.color_footer_newsletter_text};
                 font-size: ${globalConfig.type_text_font_size}px;
             }
  `;
    addStylesToDocument(sliderContentCss);
}

$(() => {
    InitCss();
    // Footer
    $('[data-section-id="footer"] .collapsible-trigger').on('click', function () {
        $(this).siblings('.collapsible-content').slideToggle();
        $(this).find('svg').toggleClass('icon_turn');
    });
    $('#section_footer')
        .on('click', '#submit_footer_newsletter', () => {
            const emailExp = /^([A-Za-z0-9_\-.])+@([A-Za-z0-9_\-.])+\.([A-Za-z]{2,4})$/g;
            const emailObj = $('#input_email_footer_newsletter');
            const email = emailObj.val();
            const invalidFeedback = $('#footer-newsletter .invalid-feedback');
            const validFeedback = $('#footer-newsletter .valid-feedback');
            const feedbacks = {
                is_empty: 'Please enter your email address.',
                not_formatted: 'Please enter a valid email address.',
                is_successful: 'Thanks for subscribing! We will send news to your email.',
            };
            emailObj.removeClass('is-valid is-invalid');
            invalidFeedback.html('').hide();
            validFeedback.html('').hide();

            if (email === '') {
                invalidFeedback.html(feedbacks.is_empty).show();
                emailObj.addClass('is-invalid');
                setTimeout(() => {
                    invalidFeedback.html('').hide();
                }, 2000);
                return;
            }
            if (!emailExp.test(email)) {
                invalidFeedback.html(feedbacks.not_formatted).show();
                emailObj.addClass('is-invalid');
                setTimeout(() => {
                    invalidFeedback.html('').hide();
                }, 2000);
                return;
            }
            $('#submit_footer_newsletter').attr('disabled', '');
            $.ajax({
                url: '/api/emailsubscribe',
                type: 'post',
                dataType: 'text',
                data: {
                    email,
                },
                success (data, textStatus, jqXHR) {
                    if (data.no == 0) {
                        emailObj.addClass('is-valid');
                        validFeedback.html(feedbacks.is_successful).show();
                        setTimeout(() => {
                            validFeedback.html('').hide();
                        }, 2000);
                    }
                },
                error (jqXHR) {
                    emailObj.addClass('is-invalid');
                    // invalidFeedback.html(JSON.parse(jqXHR.responseText).errors).show();
                    setTimeout(() => {
                        invalidFeedback.html('').hide();
                    }, 2000);
                },
                complete () {
                    $('#submit_footer_newsletter').removeAttr('disabled');
                },
            });
        })
        .on('keyup', '#input_email_footer_newsletter', (e) => {
            if (e.keyCode === 13) {
                $('#submit_footer_newsletter').trigger('click');
            }
        });
    const $content = $('[data-section-id="footer"] .collapsible-content');
    $(window).on('resize', () => {
        $(window).width() > window.breakpoint ? $content.css('display', 'block') : $content.css('display', 'none');
    });
});
