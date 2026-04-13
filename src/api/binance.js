import { API_CONFIG, SYMBOL_CONFIG } from '../config/api.js';


export async function fetchKlines(symbol = SYMBOL_CONFIG.DEFAULT, limit = API_CONFIG.KLINE_LIMIT) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.REQUEST_TIMEOUT);

    try {
        const response = await fetch(
            `${API_CONFIG.BASE_URL}/klines?symbol=${symbol}&interval=${API_CONFIG.INTERVAL}&limit=${limit}`,
            { signal: controller.signal }
        );
        if (!response.ok) {
            throw new Error(`API error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();

        return data.map(([time, open, high, low, close]) => ({
            time,
            open: parseFloat(open),
            high: parseFloat(high),
            low: parseFloat(low),
            close: parseFloat(close)
        }));
    } finally {
        clearTimeout(timeoutId);
    }
}
