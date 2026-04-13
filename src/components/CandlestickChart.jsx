import { useCanvasChart } from '../hooks/useCanvasChart.js';
import {
    setupCanvas,
    clearCanvas,
    getPriceBounds,
    priceToY,
    drawGrid,
    drawAxes,
    drawLogo,
    PADDING
} from '../utils/canvas.js';
import { CANDLE_CHART_CONFIG } from '../config/chart.js';

export default function CandlestickChart(props) {
    const draw = (canvas, size) => {
        const canvasEl = canvas();
        if (!canvasEl) return;

        const points = props.data();
        if (!points?.length) return;

        const { width, height } = size();
        const ctx = setupCanvas(canvasEl, width, height);
        clearCanvas(ctx, width, height);

        const { minPrice, maxPrice, priceRange } = getPriceBounds(points);
        const chartWidth = width - PADDING.left - PADDING.right;
        const chartHeight = height - PADDING.top - PADDING.bottom;

        drawGrid(ctx, width, height, PADDING, maxPrice, priceRange);

        // Свечи
        const candleWidth = Math.max(
            (chartWidth / points.length) * CANDLE_CHART_CONFIG.WIDTH_RATIO,
            CANDLE_CHART_CONFIG.MIN_WIDTH
        );

        points.forEach((candle, i) => {
            const x = PADDING.left + (chartWidth * i) / points.length + chartWidth / points.length / 2;
            const isUp = candle.close >= candle.open;

            const yOpen = priceToY(candle.open, minPrice, priceRange, chartHeight, PADDING.top);
            const yClose = priceToY(candle.close, minPrice, priceRange, chartHeight, PADDING.top);
            const yHigh = priceToY(candle.high, minPrice, priceRange, chartHeight, PADDING.top);
            const yLow = priceToY(candle.low, minPrice, priceRange, chartHeight, PADDING.top);

            ctx.strokeStyle = isUp ? CANDLE_CHART_CONFIG.BULL_COLOR : CANDLE_CHART_CONFIG.BEAR_COLOR;
            ctx.lineWidth = CANDLE_CHART_CONFIG.WICK_WIDTH;
            ctx.beginPath();
            ctx.moveTo(x, yHigh);
            ctx.lineTo(x, yLow);
            ctx.stroke();

            ctx.fillStyle = isUp ? CANDLE_CHART_CONFIG.BULL_COLOR : CANDLE_CHART_CONFIG.BEAR_COLOR;
            const bodyTop = Math.min(yOpen, yClose);
            const bodyHeight = Math.abs(yClose - yOpen) || 1;
            ctx.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
        });

        drawAxes(ctx, width, height, PADDING);
        drawLogo(ctx, width, height, PADDING);
    };

    const { setCanvas } = useCanvasChart(draw);

    return <canvas ref={setCanvas} class="chart-canvas" />;
}
