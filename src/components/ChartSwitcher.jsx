import { Show, createMemo } from 'solid-js';
import { getLastPrices, getPriceChange, formatPrice } from '../utils/price.js';
import { APP_CONFIG, TEXTS } from '../config/app.js';

export default function ChartSwitcher(props) {
    const prices = createMemo(() => getLastPrices(props.data()));
    const priceChange = createMemo(() => getPriceChange(prices().last, prices().prev));

    return (
        <div class="switcher-container">
            <h1 class="title">{TEXTS.TITLE}</h1>

            <div class="switcher">
                <button
                    classList={{ active: props.type() === APP_CONFIG.DEFAULT_CHART_TYPE }}
                    onClick={() => props.setType(APP_CONFIG.DEFAULT_CHART_TYPE)}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    <span>{TEXTS.BUTTONS.LINEAR}</span>
                </button>
                <button
                    classList={{ active: props.type() === 'candlestick' }}
                    onClick={() => props.setType('candlestick')}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="6" y="4" width="4" height="16" />
                        <rect x="14" y="9" width="4" height="11" />
                        <line x1="8" y1="2" x2="8" y2="4" />
                        <line x1="16" y1="7" x2="16" y2="9" />
                        <line x1="8" y1="20" x2="8" y2="22" />
                        <line x1="16" y1="20" x2="16" y2="22" />
                    </svg>
                    <span>{TEXTS.BUTTONS.CANDLESTICK}</span>
                </button>
            </div>

            <Show when={prices().last}>
                <div class="price-info">
                    <span class="price-label">{TEXTS.PRICE.LABEL}</span>
                    <span class="price-value">{formatPrice(prices().last)}</span>
                    <span classList={{
                        'price-change': true,
                        'positive': prices().last >= prices().prev,
                        'negative': prices().last < prices().prev
                    }}>
                        {priceChange()?.toFixed(2) + '%'}
                    </span>
                </div>
            </Show>
        </div>
    );
}
