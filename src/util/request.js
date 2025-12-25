import axios from 'axios';

// 1分钟超时
const TIMEOUT = 60 * 1000;

export const instance = axios.create({
    timeout: TIMEOUT
});

// TOOD::全埋点注入
instance.interceptors.request.use((config) => config, error => Promise.reject(error));

function onSuccess(response, callback) {
    if (response.status === 200) {
        callback(response.data);
    } else {
        console.error(response, ': request error');
        callback({});
    }
}

export function request({
    method = 'GET',
    url,
    data = {},
    header = {}
}) {
    const options = {
        url,
        method,
        header
    };

    if (method.toUpperCase() === 'GET') {
        options.params = data;
    } else {
        options.data = data;
    }

    return new Promise((resolve, reject) => {
        instance(options)
            .then((response) => {
                onSuccess(response, resolve);
            })
            .catch(error => {
                console.error(error, ': request error');
                reject(error);
            });
    });
}

export const get = (url, data = {}, header = {}) => request({
    method: 'GET',
    url,
    data,
    header
});

export const post = (url, data = {}, header = {}) => request({
    method: 'POST',
    url,
    data,
    header
});

export const put = (url, data = {}, header = {}) => request({
    method: 'PUT',
    url,
    data,
    header
});

export const patch = (url, data = {}, header = {}) => request({
    method: 'PATCH',
    url,
    data,
    header
});

export const deleteReq = (url, data = {}, header = {}) => request({
    method: 'DELETE',
    url,
    data,
    header
});

// 后台发送数据，无法获取响应结果
// 使用场景: 埋点
export const sendBeacon = (url, data = {}) => {
    if (navigator.sendBeacon) {
        navigator.sendBeacon(url, data);
    } else {
        request({
            method: 'POST',
            data
        });
    }
};

export default {
    instance,
    request,
    get,
    post,
    put,
    patch,
    delete: deleteReq,
    sendBeacon
};