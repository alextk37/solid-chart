import { createSignal, onMount, onCleanup, createEffect } from 'solid-js';
import { CHART_DIMENSIONS } from '../config/chart.js';


export function useCanvasChart(draw) {
    const [canvas, setCanvas] = createSignal(null);
    const [size, setSize] = createSignal(CHART_DIMENSIONS.DEFAULT_SIZE);

    const handleResize = (entries) => {
        for (const entry of entries) {
            setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
        }
    };

    onMount(() => {
        const canvasEl = canvas();
        if (!canvasEl) return;

        const container = canvasEl.parentElement;
        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(container);

        const rect = container.getBoundingClientRect();
        setSize({ width: rect.width, height: rect.height });

        onCleanup(() => resizeObserver.disconnect());
    });

    createEffect(() => {
        draw(canvas, size);
    });

    return { canvas, setCanvas, size };
}
