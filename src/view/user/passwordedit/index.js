import $ from 'jquery';

import '@/util/jqueryEx';
import '@/util/imgLazy';
import '@/assets/css/tailwind.css';
import '@/assets/css/qorAuth.css';
import './index.css';


const {hinfo} = window;
if (hinfo && hinfo.hasOwnProperty("transparent") && hinfo.transparent == true) {
    $(".qor-auth-light").css("padding-top", "290px");
}
$("#pwd_sub_btn").on('click', () => {
    pwdPost();
});

function pwdPost() {
    fetch("/auth/password/update", {
        "headers": {
            "accept": "application/json",
            "content-type": "application/x-www-form-urlencoded",
        },
        "body": $('#pwd_sub').serialize(),
        "method": "POST"
    }).then((res) => res.text()).then((res) => {
        window.location.href = "/auth/login";
    }).catch((err) => {});
    return true;
}