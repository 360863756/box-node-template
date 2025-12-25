/* eslint-disable import/prefer-default-export */
import $ from 'jquery';

const i = function (s) {
    try {
        if (typeof JSON.parse(s) === 'object') {
            return true;
        }
    } catch (e) {
        //
    }
    return false;
};

export const receiveMessage = function (s) {
    if (!i(s.data)) {
        return;
    }
    const messageData = JSON.parse(s.data);
    if (messageData.types === 'auth') {
        const payName = messageData.payMethod ? messageData.payMethod : 'paypal';
        const eleIframe = document.querySelector(`.iframe-view_${payName}`);
        eleIframe.contentWindow.postMessage(JSON.stringify({ types: 'auth', data: 'auth' }), '*');
    } else if (messageData.types === 'auth_s') {
        const eleIframe = document.querySelector('.iframe-view_stripe');
        eleIframe.contentWindow.postMessage(JSON.stringify({ types: 'auth', data: 'auth' }), '*');
    } else if (messageData.types === 'onApproveMsg') {
        $(document.body).trigger('event.track', { type: 18, data: 'approve: approveURL IS NULL' });
    } else if (messageData.types === 'onClickCard') {
        $(document.body).trigger('event.track', { type: 22 });
    }
};

export default {
    receiveMessage
};