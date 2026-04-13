// Конфигурация API Binance

export const API_CONFIG = {
    // Базовый URL API Binance
    BASE_URL: 'https://api.binance.com/api/v3',

    // Интервал свечи
    INTERVAL: '1m',

    // Лимит свечей за один запрос
    KLINE_LIMIT: 100,

    // Таймаут запроса
    REQUEST_TIMEOUT: 10000,
};

// Торговая пара
export const SYMBOL_CONFIG = {
    // Символ по умолчанию
    DEFAULT: 'SOLUSDT',

    // Отображаемое название
    DISPLAY_NAME: 'SOL/USDT',

    // Количество точек данных для отображения на графике
    DEFAULT_DATA_POINTS: 100,
};
