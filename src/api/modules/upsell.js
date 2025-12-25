import { get, post } from '@/util/request';

/**
 * @desc 获取推荐商品
 */
export const getProductList = (params) => get('/api/recommend_product/list', params);

/**
 * @desc 创建订单
 */
export const createOrderInfo = (params) =>
    post('/api/recommend_product/create_order', params, {
        'Content-Type': 'application/json',
    });

/**
 * @desc 获取剩余时间
 */
export const getRemainTime = (params) => get('/api/recommend_product/get_recommend_event_time', params);

