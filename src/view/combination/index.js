import $ from 'jquery';
// eslint-disable-next-line import/no-extraneous-dependencies
import "../products/index.css";
import "../products/index";

$(() => {

    const urlParams = new URLSearchParams(window.location.search);
    const productID = urlParams.get('product_id');
    $(`.product-info__combo a[data-productID=${productID}]`).addClass('checked_combo');

    $('.product-info__combo a[data-productID]').each(function () {
        const href = $(this).attr('href');
        const currentPathname = href.split('?')[0];
        const currentQuery = href.split('?')[1];
        const searchParams = new URLSearchParams(window.location.search);
        const currentParams = new URLSearchParams(currentQuery);
        currentParams.forEach((value, key) => {
            searchParams.set(key, value);
        });

        $(this).attr('href', `${currentPathname}?${searchParams.toString()}`);
    });
});