// Конфигурация приложения

export const APP_CONFIG = {
    // График по умолчанию
    DEFAULT_CHART_TYPE: 'linear',

    // Доступные типы графиков
    CHART_TYPES: ['linear', 'candlestick'],
};

// UI
export const TEXTS = {
    // Заголовок
    TITLE: 'SOL / USDT',

    // Кнопки переключателя
    BUTTONS: {
        LINEAR: 'Линейный',
        CANDLESTICK: 'Свечи',
    },

    // Загрузка
    LOADING: 'Загрузка данных...',

    // Ошибка
    ERROR: {
        RETRY: 'Попробовать снова',
    },

    // Цена
    PRICE: {
        LABEL: 'Текущая цена:',
        EMPTY_VALUE: '-',
    },
};
