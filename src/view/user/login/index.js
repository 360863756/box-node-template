import $ from 'jquery';

import '@/util/jqueryEx';
import '@/util/imgLazy';
import "bootstrap/dist/js/bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import '@/assets/css/tailwind.css';
import '@/assets/css/checkout_set.css';
import '@/assets/css/styleLogin.css';
import '@/assets/css/bootstrap341.min.css';
import './index.css';


$('body').addClass(
    'page-template-default page page-id-9 custom-background wp-custom-logo woocommerce-account woocommerce-page woocommerce-no-js opal-style opal-content-layout- opal-header-style-1 chrome platform-windows woocommerce-active product-style-1 opal-label-sale-square opal-menu-effect-3 opal-layout-wide opal-pagination-6 opal-canvas-light opal-page-title-top-bottom opal-footer-skin-light opal-header-skin-light opal-header-sticky-skin-light opal-button-animation-bg-1 opal-comment-4 opal-comment-form-3 opal-post-navigation-2 elementor-default'
);
  


$('.login-button').click(function () {
    $(this).addClass('button-check');
    $(this).removeClass('button-another');
    $('.register-button').addClass('button-another');
    $('.register-button').removeClass('button-check');
    $('#login-form').css('display', 'block');
    $('#register-form').css('display', 'none');
});
$('.register-button').click(function () {
    $(this).addClass('button-check');
    $(this).removeClass('button-another');
    $('.login-button').addClass('button-another');
    $('.login-button').removeClass('button-check');
    $('#login-form').css('display', 'none');
    $('#register-form').css('display', 'block');
});
$('#Register-font').click(() => {
    $('.register-button').addClass('button-check');
    $('.register-button').removeClass('button-another');
    $('.login-button').addClass('button-another');
    $('.login-button').removeClass('button-check');
    $('#login-form').css('display', 'none');
    $('#register-form').css('display', 'block');
});

const {hinfo} = window;
if (hinfo && hinfo.hasOwnProperty("transparent") && hinfo.transparent == true) {
    $(".opal-wrapper.login-view").css("padding-top", "120px");
}
let autoLoginTimer;

function RegisterPost() {
    if (autoLoginTimer != undefined) {
        window.clearInterval(autoLoginTimer);
    }
    const Fname = $('#Fname').val(),
        Lname = $('#Lname').val(),
        Em = $('#Em').val(),
        PW = $('#PW').val(),
        CPW = $('#CPW').val();
    const reg = /@/;
    const isEmailRight = reg.test(Em);
    if (isEmailRight == true && PW != '' && CPW != '') {
        $.ajax({
            headers: {
                Accept: "application/json; charset=utf-8",
                "Content-Type": "application/x-www-form-urlencoded",
            },
            type: 'POST',
            url: '/auth/password/register',
            data: $('#registerform1').serialize(),
            beforeSend () {},
            success (res, status, xhr) {
                // AD_signup()
                $('#successModal').modal("show");
                $('#login_email').val(Em);
                $('#login_pwd').val(PW);
                autoLogin();
            },
            error (xhr) {
                $("#register_notice").text(JSON.parse(xhr.responseText).error);
                $('#register_notice').addClass("animated shake");
                setTimeout(() => {
                    $('#register_notice').removeClass("animated shake");
                }, 2000);
            }
        });
    } else {
        return false;
    }
}
//  login 
function login() {
    $.ajax({
        headers: {
            "Accept": "application/json; charset=utf-8",
            "Content-Type": "application/x-www-form-urlencoded",
        },
        type: 'POST',
        data: $('#login_form').serialize(),
        url: '/auth/password/login',
        beforeSend () {},
        success (response, status, xhr) {
            if (xhr.status === 200) {
                // conversion_sign_up(function () {
                window.location.href = '/account';
                // })
            }
        },
        error (xhr) {
            if (xhr.status === 401) {
                $('.login_notice').show();
                $('.login_notice').addClass("animated  shake");
                setTimeout(() => {
                    $('.login_notice').removeClass("animated  shake");
                }, 1000);
            }
        }
    });
}

// auto login
function autoLogin() {
    const Em = $('#Em').val();
    const PW = $('#PW').val();
    $('#login_email').val(Em);
    $('#login_pwd').val(PW);

    window.setInterval(() => {
        login();
    }, 6000);
}

$('#go').click(() => {
    autoLogin();
    $("#subBtn").attr("disabled", "false");
});

$("#login_btn").bind("click", () => {
    login();
});
$("#subBtn").on('click', () => {
    RegisterPost();
});
$("#backToLogin").on('click', () => {
    $('#registerform1').css('display', 'none');
    $('#login-form').css('display', 'block');
});
$("#login_remind").show();