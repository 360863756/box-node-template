import $ from 'jquery';

import '@/util/jqueryEx';
import '@/util/imgLazy';
import '@/assets/css/tailwind.css';
import '@/assets/css/qorAuth.css';
import './index.css';


const {hinfo} = window;
if (hinfo && hinfo.hasOwnProperty("transparent") && hinfo.transparent == true) {
    $(".qor-auth-light").css("padding-top", "230px");
}
$("#email_sub-btn").on('click', () => {
    emailPost();
});

function emailPost() {
    if (true) {
        fetch("/auth/password/recover", {
            "headers": {
                "accept": "application/json",
                "content-type": "application/x-www-form-urlencoded",
            },
            "body": $('#email_sub').serialize(),
            "method": "POST"
        }).then((res) => res.text()).then((res) => {
            window.location.href = "/auth/login";
        }).catch((err) => {});
        return true;
    } 
    return false;
    
}