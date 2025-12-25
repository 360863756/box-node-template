import $ from 'jquery';
import '@/assets/css/tailwind.css';

import '@/util/jqueryEx';
import '@/util/imgLazy';
import './index.css';

$(function(){
  $.loading.show()
  var param = {
    mail_model_id: "",
    email: "",
    appeal: "",
    description: "",
  }
  var state = 0
  $(".customer-form-input input").click(function() {
    $(".customer-form-input input").parent().removeClass('customer-active')
    $(".customer-submit").removeAttr("disabled")
    $(this).parent().addClass('customer-active')
    $(".appeal-item strong").html($(this).attr("data-value"))
    param.appeal = Number($(this).val())
    if($(".rests-input").hasClass("customer-active")){
      $(".detail-question").css("display", "block")
      // $(".remark").css("display", "block")
      $(".appeal-item").addClass("remark")
      $(".customer-submit").attr("disabled", "")
      if($(".detail-question-input").val()){
        // console.log($(".detail-question-input").val())
        $(".customer-submit").removeAttr("disabled", "")
      }
    } else {
      $(".detail-question").css("display", "none")
      // $(".remark").css("display", "none")
      $(".appeal-item").removeClass("remark")
      $(".customer-submit").removeAttr("disabled")
      localStorage.setItem("remark", "")
    }
    localStorage.setItem("Request", $(this).attr("data-value"));
    
  })

  $(".detail-question .detail-question-input").on("input propertychange",  function(){
    if($(this).val()){
      $(".customer-submit").removeAttr("disabled")
      localStorage.setItem("remark", $(this).val())
    } else {
      $(".customer-submit").attr("disabled", "")
    }
  })
  
  param.mail_model_id = Number(getUrlParam("no"))
  param.email = getUrlParam("e")
  $(".mail-num strong").html(getUrlParam("no"))
  $(".mail-ad strong").html(getUrlParam("e"))
  $(".appeal-serial-num strong").html(getUrlParam("no"))
  $(".appeal-mail strong").html(getUrlParam("e"))
  $(".customer-submit").click(function(){
    
    if($('.rests-input').hasClass("customer-active")){
      param.description = $(".detail-question-input").val()
      $(".appeal-item").addClass("remark")
      localStorage.setItem("remark", $(".detail-question-input").val())
      $(".remark strong").html(localStorage.getItem("remark"))
    } else {
      param.description = ""
    }
    $.ajax({
      type: "POST",
      url: "/api/contact-customer",
      headers: {
        "Accept": "application/json; charset=utf-8",
        "Content-Type": "application/json"
      },
      data: JSON.stringify(param),
      success: function(res) {
        if(res.no === 0) {
          state = 1
          // $(".form-filling").css("display", "none")
          // $(".submit-success").css("display", "block")
          // window.location.href = window.location.href + "&state=" + state
          location.replace(window.location.href + "&state=" + state)
          $.loading.hide()
        }
        if(res.no === 1){
          $.toast.show({
              content: window.macroValue.contact_customer_text_18,
              type: "error"
          });
        }
        if(res.no === 2) {
          $.toast.show({
              content: window.macroValue.contact_customer_text_17,
              type: "warning"
          });
        }
      },
      error: function(err) {}
    })
  })
  
  if(getUrlParam("state")){
    $(".form-filling").css("display", "none")
    $(".submit-success").css("display", "block")
    // $(".remark").css("display", "block")
    $(".appeal-item strong").html(localStorage.getItem("Request"))
    if(localStorage.getItem("remark")){
      // $(".remark").css("display", "block")
      $(".appeal-item").addClass("remark")
      $(".remark strong").html(localStorage.getItem("remark"))
    }
    setTimeout(function(){
      $.loading.hide()
    }, 500)
  } else {
    $(".form-filling").css("display", "block")
    $(".submit-success").css("display", "none")
    // $(".remark").css("display", "none")
    $(".appeal-item").removeClass("remark")
    setTimeout(function(){
      $.loading.hide()
    }, 500)
  }
})


function getUrlParam(name) {
  var reg = new RegExp("(^|&)"+ name +"=([^&]*)(&|$)")
  var r = window.location.search.substr(1).match(reg)
  if (r!=null) return unescape(r[2]); return null
} 

  document.onreadystatechange = function() {
    if(document.readyState === "complete") {
      $.loading.hide()
    }
  }


  //
