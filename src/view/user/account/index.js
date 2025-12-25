import $ from 'jquery';
import "bootstrap/dist/js/bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import '@/util/jqueryEx';
import '@/util/imgLazy';
import moment from "moment";
import '@/assets/css/tailwind.css';
import '@/assets/css/woocommerce.css';
import '@/assets/css/woocommerceLayout.css';
import 'layui/dist/layui';
import 'layui/dist/css/layui.css';
import './index.css';

const {layer} = window.layui;


$(() => {
    const oarr = window.ACCOUNT_DATA.orders;
    for (let i = 0; i < oarr.length; i++) {
        if (oarr[i].State != "pending" 
        && oarr[i].State != "processingException" 
        && oarr[i].State != "48hOutboundFailed" 
        && oarr[i].State != "processing" 
        && oarr[i].State != "shipped" 
        && oarr[i].State != "deletingExpress" 
        && oarr[i].State != "newExpressing") {
            const sid = oarr[i].ID;
            $(`.cannotCancelBtn${  sid}`).remove();
            $(`.cannotCancel${  sid}`).remove();
        }
        const time = new Date(oarr[i].PaySuccessAt);
        $(`.order-time-${i}`).html(moment(time).format('YYYY-MM-DD hh:mm:ss'));
    }
    $(".sendContactService1").click(() => {
        $("#areYouSureModal").modal("hide");
        $("#formModal").modal("show");
    });
});
const {hinfo} = window;
if (hinfo && hinfo.hasOwnProperty("transparent") && hinfo.transparent == true) {
    $(".page-content").css("padding-top", "90px");
}
const {userInfo} = window.ACCOUNT_DATA;
const shipAddressId = userInfo.DefaultShippingAddress.ID;
if (shipAddressId == 0) {
    $("#myaddress").text("You haven't added an address.Click the button to add it now");
}
const firstName = userInfo.FirstName;
const lastName = userInfo.LastName;
$("#firstName").val(firstName);
$("#lastName").val(lastName);

//render the data of address form
const contactName = userInfo.DefaultShippingAddress.ContactName;
const address1 = userInfo.DefaultShippingAddress.Address1;
const address2 = userInfo.DefaultShippingAddress.Address2;
const address_city = userInfo.DefaultShippingAddress.City;
const address_country = userInfo.DefaultShippingAddress.Country;
const address_state = userInfo.DefaultShippingAddress.State;
const address_phone = userInfo.DefaultShippingAddress.Phone;

$("#contactName").val(contactName);
$("#address1").val(address1);
$("#address2").val(address2);
$("#address-city").val(address_city);
$("#address-country").val(address_country);
$("#address-state").val(address_state);
$("#address-phone").val(address_phone);

$('.order-edit-btn').click(function () {
    $('#userinfoSuccessModal').modal('show');
    $("#orderId").val($(this).data("orderid"));
    const fname = $(this).data("fname");
    const lname = $(this).data("lname");
    const address1 = $(this).data("address1");
    const address2 = $(this).data("address2");
    const city = $(this).data("city");
    const state = $(this).data("state");
    const country = $(this).data("country");
    const postcode = $(this).data("postcode");
    const phone = $(this).data("phone");
    $("#checkout_shipping_address_attributes_first_name").val(fname);
    $("#checkout_shipping_address_attributes_last_name").val(lname);
    $("#checkout_shipping_address_attributes_address1").val(address1);
    $("#checkout_shipping_address_attributes_address2").val(address2);
    $("#checkout_shipping_address_attributes_city").val(city);
    $("#checkout_shipping_address_attributes_province").val(state);
    if (!state) {
        $(".field_city").removeClass("field_half");
        $(".field_state").css("display", "none");
    }

    $("#checkout_shipping_address_attributes_country").val(country);
    $("#checkout_shipping_address_attributes_postcode").val(postcode);
    $("#checkout_shipping_address_attributes_phone").val(phone);
    if ($("#checkout_shipping_address_attributes_address1").val()) {
        $("#user-form-group").show();
    }
});
$("#checkout_shipping_address_attributes_address1").bind("input propertychange", () => {
    if (!$("#checkout_shipping_address_attributes_address1").val()) {
        $("#user-form-group").hide();
    }
});
//step1
$('.cancel_order').click(function () {
    const orderID = $(this).attr("order_id");
    $("#sendCancelOrder").attr("order_id", orderID);
    $("#Subject").val(`Attempt to cancel order - ${  orderID}`);
    $("#areYouSureModal").modal("show");
});
//step2-1
$("#sendContactService").click(() => {
    $("#areYouSureModal").modal("hide");
    $("#formModal").modal("show");
});
//step2-2
$("#showCancelErrorModal").click(() => {
    $("#areYouSureModal").modal("hide");
    $("#cancelErrorModal").modal("show");
});
//step3
$("#sendFormInfoBtn").click(() => {
    const form = document.getElementById('sendCancelForm');
    form.addEventListener("submit", () => {
        const ii = layer.load();
        const serializeUrl = $("#sendCancelForm").serializeArray();
        let res = serializeUrl.reduce((prev, cur) => {
            prev[cur.name] = cur.value;
            return prev;
        }, {});
        res = JSON.stringify(res);
        $.ajax({
            dataType: "text",
            contentType: "application/json;charset=UTF-8",
            type: 'POST',
            data: res,
            url: '/addemailcontact',
            success () {
                $("#formModal").modal("hide");
                $("#formModalSendSuccess").modal("show");
                location.reload();
                layer.closeAll();
            },
            error (error) {}
        });
    });
});
$("#sendCancelOrder").click(function () {
    const layer_index = layer.load();
    const orderID = $(this).attr("order_id");
    if (orderID) {
        cancel_order(orderID, layer_index);
    }
});

function cancel_order(orderID, layer_index) {
    let data = {};
    data.id = Number(orderID);
    data = JSON.stringify(data);
    $.ajax({
        headers: {
            Accept: "application/json; charset=utf-8",
        },
        type: 'PUT',
        data,
        dataType: 'json',
        contentType: 'application/json;charset=utf-8',
        url: '/api/account/order/cancel',
        beforeSend () {},
        success (res) {
            if (res.no == 0) {
                $("#cancelErrorModal").modal("hide");
                location.reload();
            }
            layer.close(layer_index);
        },
        error (xhr) {
            // window.alert(xhr.status + ': ' + xhr.statusText);
        }
    });
}
$("#form_shippingAddress").on("submit", (ev) => {
    const ii = layer.load();
    const serializeUrl = $("#form_shippingAddress").serializeArray();
    const FormRes = serializeUrl.reduce((prev, cur) => {
        prev[cur.name] = cur.value;
        return prev;
    }, {});
    if (!FormRes.Country) {
        layer.alert("Country Required!");
        return;
    }
    // if(!FormRes.State){
    //   layer.alert("State Required!");
    //   return;
    // }
    const orderID = parseInt($("#orderId").val());
    const data = {
        ID: orderID,
        Address: FormRes,
    };
    const OrderInfoByID = $(`.orderid-${  orderID}`);
    const JSON_data = JSON.stringify(data);
    $.ajax({
        headers: {
            "Accept": "application/json; charset=utf-8",
            "Content-Type": "application/json"
        },
        type: 'PUT',
        data: JSON_data,
        dataType: 'json',
        url: '/account/order/modifyAddress',
        success (res) {
            layer.closeAll();
            if (res.no == 0) {
                layer.msg(res.data);
                $('#userinfoSuccessModal').modal('hide');
                location.reload();
            }
        },
        error (xhr) {
            // window.alert(xhr.status + ': ' + xhr.statusText);
        }
    });
});

//Edit userinfo
$('#Save-btn').click(() => {
    // show loading
    $('#modal_loading').show();
    let flag = true;
    const firstName = $("#firstName").val();
    const lastName = $("#lastName").val();
    const pwd = $("#user_psd").val();
    const cpwd = $("#user_psd_confirm").val();
    if (pwd != "" && cpwd != "" && pwd == cpwd) {
        $.ajax({
            url: `/auth/password/change?new_password=${  pwd}`,
            type: 'get',
            success (data) {
                $('.account_success_notes').show();
                setTimeout(() => {
                    $('.account_success_notes').fadeOut();
                }, 3000);
                if (data.no != 0) {
                    flag = false;
                }
            }
        });
    }
});

//toggle the type of  input  (pwd or text)
let flag = true;
$("#pwd-icon").click(() => {
    if (flag) {
        $("#pwd-icon img").attr("src", "/images/pwdVisible.svg");
        $("#password").attr("type", "text");
        flag = false;
    } else {
        $("#pwd-icon img").attr("src", "/images/pwdInvisible.svg");
        $("#password").attr("type", "password");
        flag = true;
    }
});
const localValue = localStorage.getItem("local_order");
if (localValue) {
    $('#Orders').trigger("click");
}


function Orders () { 
    $('#Dashboard').on('click',function(){
        $('#my-Orders').hide();
        $('#my-account').show();
        $('#my-save').hide();
        $("#my-address").hide();
        $(".woocommerce-MyAccount-navigation li").removeClass("is-active");
        $(this).addClass("is-active");
        localStorage.removeItem("local_order");
    });
    $('#Orders').on('click',function(){
        $('#my-Orders').show();
        $('#my-account').hide();
        $('#my-save').hide();
        $("#my-address").hide();
        $(".woocommerce-MyAccount-navigation li").removeClass("is-active");
        $(this).addClass("is-active");
        localStorage.setItem("local_order","1");
        localStorage.removeItem("local_dashboard");
    });
    // $('#orderList').hide();
    // $('#my-Orders').show();
    // $('#my-Orders').show();
}

Orders();
$(document).on('resize',() =>{
    Orders();
});


$(() =>{
    $('#Edit-btn').bind('click',() =>{
        $('.account_notes').hide();
        $('.before_pwd').hide();
        $('.account_success_notes').hide();
        $('.change_psd').show();
        $('.change_style').addClass('changeClass');
        $('#Edit-btn').hide();
        $('#Save-btn').show();
        $('#cancel-btn').show();
        $('#user_psd').val("");
        $('#user_psd_confirm').val("");
    });

    $('#Save-btn').click(() =>{
        const pwd = $("#user_psd").val();
        const cpwd =  $("#user_psd_confirm").val();
        if(pwd == "" || cpwd == ""){
            $('.psw_blank_notes').show();
        }else if(pwd != cpwd){
            $('.psw_same_notes').show();
        }else{  
            $('.change_style').removeClass('changeClass');
            $('.before_pwd').show();
            $('.change_psd').hide();
            $('#Save-btn').hide();
            $('#cancel-btn').hide();
            $('#Edit-btn').show();
            $('.psd_notes').hide();
        }
    });

    $('#cancel-btn').click(() =>{
        $('.before_pwd').show();
        $('.account_notes').show();
        $('.change_psd').hide();
        $('#Save-btn').hide();
        $('#cancel-btn').hide();
        $('#Edit-btn').show();
        $('.psd_notes').hide();
    });

    // address
    $('#address').bind('click',() =>{
        $('#my-account').hide();
        $('#my-save').hide();
        $('#my-Orders').hide();
        $("#my-address").show();
    });
    //confirm password
    $("#inputSuccess3").bind("input propertychange",function(event){
        if($(this).val() == $('#inputSuccess').val()){
            $('#logo-confrim').addClass('glyphicon glyphicon-ok form-control-feedback');
        }else{
            $('#logo-confrim').removeClass('glyphicon glyphicon-ok form-control-feedback');
        }
    });
    $('#address-btn').bind('click',() => {
        $('#wrapper-address').hide();
        $('#addNewAddress').show();
    });
    $('#addNewAddress-Cancel').bind('click',() => {
        $('#wrapper-address').show();
        $('#addNewAddress').hide();
    });
});

// user info
$('#ipt').click(() => {
    $.ajax({
        url: '/account/profile',
        type: 'post',
        data: {  
            name: 'jack',
            style: 'cool'
        },
        success (data) { 
            $('body').append(data);
        }
    });
});