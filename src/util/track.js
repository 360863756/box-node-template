import $ from 'jquery';

const query = window.location.search.substring(1);
const vars = query.split("&");
const versions = function () {
    const u = navigator.userAgent;
    const ua = navigator.userAgent.toLowerCase();
    return {
        trident: u.indexOf('Trident') > -1, //IE
        presto: u.indexOf('Presto') > -1, //opera
        webKit: u.indexOf('AppleWebKit') > -1, //Apple, google
        gecko: u.indexOf('Gecko') > -1 && u.indexOf('KHTML') === -1, //Firefox
        mobile: !!u.match(/AppleWebKit.*Mobile.*/), //mob
        ios: !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/), //ios
        android: u.indexOf('Android') > -1 || u.indexOf('Linux') > -1, //android or uc
        iPhone: u.indexOf('iPhone') > -1, //iPhone or QQHD
        iPad: u.indexOf('iPad') > -1, //iPad
        webApp: u.indexOf('Safari') === -1, //web
        iosv: u.substr(u.indexOf('iPhone OS') + 9, 3), //ios
        weixin: ua.match(/MicroMessenger/i) === "micromessenger", //wechat
        fbapp: u.indexOf('FBAV') > -1, //Facebook App
        line: u.indexOf('Line') > -1 //Line
    };
}();

function getParamsStr(data){
    Object.keys(data).forEach(i => {
        if(typeof data[i] === 'function') {
            delete data[i];
        }
    });

    return Object.keys(data).map((i) =>{
        if(Array.isArray(data[i])){
            return data[i].map((item) =>`${i  }=${  item}`).join("&");
        }
        return `${i  }=${  data[i]}`;  
    }).join("&");
}

export function googleEvent(data){               
    if(navigator.sendBeacon) {
        navigator.sendBeacon(`/api/localevent?${  getParamsStr(data)}`);
    } else {
        $.ajax({ 
            type: 'Get',
            url: `/api/localevent?${  getParamsStr(data)}`,  
        });
    }
}
    
function getQueryVariable(variable) {
    if (!vars) {
        return false;
    }
    for (let i = 0; i < vars.length; i+=1) {
        const pair = vars[i].split("=");
        if (pair[0] === variable) {
            return pair[1];
        }
    }
    return (false);
}

export function submitEvent(data) {
    const type = data.type || '';
    const qr = getQueryVariable('fbclid');
    const uid = getQueryVariable('uid');
    let q = `et=${type}`;
    const s = versions.fbapp ? "fb" : ""; // from
    const c = qr || ""; // fbid
    let d = uid || "";
    if(data?.uid){
        d = data.uid;
    }
    if(data?.type)data.et = data.type;
    if(s.length > 0){
        q += `&sc=${  s}`;
    }
    if(c.length > 0){
        q += `&ci=${  c}`;
    }
    if(d.length > 0){
        q += `&uid=${  d}`;
    }
    if(Number(type) === 6){
        const qstr = `et=6&at=${  data.at  }&ui=${  data.ui}`;
        if(navigator.sendBeacon) {
            navigator.sendBeacon(`/tracking/et_a?${  qstr}`);
        } else {
            $.get(`/tracking/et_a?${  qstr}`);
        }
    } else if(Number(type) === 12){
        q += `&er=${  data.data || ""}`;
        if(navigator.sendBeacon) {
            navigator.sendBeacon(`/tracking/et?${  q}`);
        } else {
            $.get(`/tracking/et?${  q}`);
        }
    } else if(Number(type) === 18){
        q += `&er=${  data.data || ""}`;
        if(navigator.sendBeacon) {
            navigator.sendBeacon(`/tracking/et?${  q}`);
        } else {
            $.get(`/tracking/et?${  q}`);
        }
    } else if(Number(type) === 19 || Number(type) === 20){
        q += `&time=${  data.data || 0}`;
        if(navigator.sendBeacon) {
            navigator.sendBeacon(`/tracking/et?${  q}`);
        } else {
            $.get(`/tracking/et?${  q}`);
        }
    } else if(typeof data?.callback === 'function') {
        const { callback } = data;
        if(navigator.sendBeacon) {
            navigator.sendBeacon(`/tracking/et?${  getParamsStr(data)}`);
            callback();
        } else {
            $.ajax({ 
                type: 'Get',
                url: `/tracking/et?${  getParamsStr(data)}`,  
            }).always(callback);
        }
    } else if(navigator.sendBeacon) {
        navigator.sendBeacon(`/tracking/et?${  getParamsStr(data)}`);
    } else {
        $.ajax({ 
            type: 'Get',
            url: `/tracking/et?${  getParamsStr(data)}`,  
        });
    }
}

    
export default {
    submitEvent,
    googleEvent
};