import { DATA_PRECISION } from '../config/chart.js';


export function getLastPrices(data) {
    if (!data?.length) return { last: null, prev: null };
    return {
        last: data[data.length - 1]?.close ?? null,
        prev: data[data.length - 2]?.close ?? null
    };
}

export function getPriceChange(last, prev) {
    if (!last || !prev) return null;
    return ((last - prev) / prev) * 100;
}

export function formatPrice(price) {
    if (price == null) return '-';
    return price.toFixed(DATA_PRECISION.PRICE_DECIMALS);
}
