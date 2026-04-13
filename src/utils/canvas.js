import {
    CHART_DIMENSIONS,
    LOGO_CONFIG,
    CANVAS_COLORS,
    FONT_CONFIG,
} from '../config/chart.js';


export const { PADDING, GRID_LINES } = CHART_DIMENSIONS;

export const logoImage = new Image();
logoImage.src = LOGO_CONFIG.SRC;

export function setupCanvas(canvas, width, height) {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return ctx;
}

export function clearCanvas(ctx, width, height) {
    ctx.clearRect(0, 0, width, height);
}

export function getPriceBounds(points) {
    const prices = points.flatMap(p => [p.low, p.high, p.close]);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = maxPrice - minPrice || 1;
    return { minPrice, maxPrice, priceRange };
}

export function priceToY(price, minPrice, priceRange, chartHeight, topPadding) {
    return topPadding + chartHeight * (1 - (price - minPrice) / priceRange);
}

export function drawGrid(ctx, width, height, padding, maxPrice, priceRange) {
    const chartHeight = height - padding.top - padding.bottom;

    ctx.strokeStyle = CANVAS_COLORS.GRID;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);

    for (let i = 0; i <= GRID_LINES; i++) {
        const y = padding.top + (chartHeight * i) / GRID_LINES;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();

        const price = maxPrice - (priceRange * i) / GRID_LINES;
        ctx.fillStyle = CANVAS_COLORS.PRICE_LABEL;
        ctx.font = FONT_CONFIG.PRICE_LABEL;
        ctx.textAlign = 'right';
        ctx.fillText(price.toFixed(2), padding.left - 10, y + 4);
    }
    ctx.setLineDash([]);
}

export function drawAxes(ctx, width, height, padding) {
    ctx.strokeStyle = CANVAS_COLORS.AXIS;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top);
    ctx.lineTo(padding.left, height - padding.bottom);
    ctx.lineTo(width - padding.right, height - padding.bottom);
    ctx.stroke();
}

export function drawLogo(ctx, width, height, padding) {
    if (!logoImage.complete || logoImage.naturalWidth === 0) return;

    ctx.globalAlpha = LOGO_CONFIG.OPACITY;
    const logoBaseSize = Math.min(width, height) * LOGO_CONFIG.SIZE_RATIO;
    const aspectRatio = logoImage.naturalWidth / logoImage.naturalHeight;
    const logoWidth = logoBaseSize;
    const logoHeight = logoBaseSize / aspectRatio;

    const logoX = width - padding.right - logoWidth - LOGO_CONFIG.OFFSET;
    const logoY = height - padding.bottom - logoHeight - LOGO_CONFIG.OFFSET;

    ctx.drawImage(logoImage, logoX, logoY, logoWidth, logoHeight);
    ctx.globalAlpha = 1;
}
