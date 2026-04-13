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
import { LINE_CHART_CONFIG } from '../config/chart.js';

export default function LinearChart(props) {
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

        const gradient = ctx.createLinearGradient(0, PADDING.top, 0, height - PADDING.bottom);
        gradient.addColorStop(LINE_CHART_CONFIG.GRADIENT.START.offset, LINE_CHART_CONFIG.GRADIENT.START.color);
        gradient.addColorStop(LINE_CHART_CONFIG.GRADIENT.END.offset, LINE_CHART_CONFIG.GRADIENT.END.color);

        ctx.strokeStyle = LINE_CHART_CONFIG.COLOR;
        ctx.lineWidth = LINE_CHART_CONFIG.LINE_WIDTH;

        ctx.beginPath();
        points.forEach((point, i) => {
            const x = PADDING.left + (chartWidth * i) / Math.max(points.length - 1, 1);
            const y = priceToY(point.close, minPrice, priceRange, chartHeight, PADDING.top);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(PADDING.left, height - PADDING.bottom);
        points.forEach((point, i) => {
            const x = PADDING.left + (chartWidth * i) / Math.max(points.length - 1, 1);
            const y = priceToY(point.close, minPrice, priceRange, chartHeight, PADDING.top);
            ctx.lineTo(x, y);
        });
        ctx.lineTo(width - PADDING.right, height - PADDING.bottom);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();

        drawAxes(ctx, width, height, PADDING);
        drawLogo(ctx, width, height, PADDING);
    };

    const { setCanvas } = useCanvasChart(draw);

    return <canvas ref={setCanvas} class="chart-canvas" />;
}
