// Конфигурация графиков

// Размеры и отступы
export const CHART_DIMENSIONS = {
    // Отступы графика
    PADDING: {
        top: 20,
        right: 20,
        bottom: 30,
        left: 60,
    },

    // Дефолтный размер canvas
    DEFAULT_SIZE: {
        width: 800,
        height: 400,
    },

    // Высота графика
    CSS_HEIGHT: '450px',

    // Количество линий сетки
    GRID_LINES: 10,
};

// Логотип
export const LOGO_CONFIG = {
    // Путь к файлу логотипа
    SRC: '/image/solanaLogo.png',

    // Прозрачность
    OPACITY: 0.3,

    // Размер относительно минимальной стороны графика
    SIZE_RATIO: 0.45,

    // Отступ от краёв
    OFFSET: 15,
};

// Цвета canvas
export const CANVAS_COLORS = {
    // Сетка
    GRID: '#e2e8f09e',

    // Текст ценовых меток
    PRICE_LABEL: '#64748b',

    // Оси
    AXIS: '#cbd5e1',
};

// Шрифты
export const FONT_CONFIG = {
    PRICE_LABEL: '12px sans-serif',
};

// Линейный график
export const LINE_CHART_CONFIG = {
    // Основной цвет линии
    COLOR: '#9945ff',

    // Толщина линии
    LINE_WIDTH: 2.5,

    // Градиент под линией
    GRADIENT: {
        START: { color: 'rgba(153, 69, 255, 0.4)', offset: 0 },
        END: { color: 'rgba(33, 225, 145, 0.34)', offset: 1 },
    },
};

// Свечной график
export const CANDLE_CHART_CONFIG = {
    // Цвет бычьей свечи
    BULL_COLOR: '#10b981',

    // Цвет медвежьей свечи
    BEAR_COLOR: '#ef4444',

    // Толщина фитиля
    WICK_WIDTH: 1,

    // Коэффициент ширины свечи относительно шага
    WIDTH_RATIO: 0.8,

    // Минимальная ширина свечи в пикселях
    MIN_WIDTH: 4,
};

// Точность данных
export const DATA_PRECISION = {
    // Количество знаков после запятой для цены
    PRICE_DECIMALS: 2,
};
