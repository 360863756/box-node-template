
export function pixelEventCount(type, country, val) {
  //type: 1:"PageView" 2:"AddToCart" 3:"AddPaymentInfo" 4:"InitiateCheckout" 5:"Purchase"
  let query = "EventName=";
  query += (type == 1 ? "PageView":type == 2 ? "AddToCart": type == 3 ? "AddPaymentInfo": type == 4 ? "InitiateCheckout":"Purchase")
  if(type == 5){
      query += "&DeliveryCountry=" + country + "&Value=" + val;
  }
  $.ajax({
      headers: {
          Accept: "application/json; charset=utf-8",
          "Content-Type": "application/json; charset=utf-8",
          "Access-Control-Allow-Origin" : "*"
      },
      type: 'get',
      url: '/tracking/pixel?' + query,
      success: function(res) {
          //
      },
      error: function(xhr) {
          //
      }
  });
}