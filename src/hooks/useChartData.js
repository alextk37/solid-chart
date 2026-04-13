import { createSignal, onMount, onCleanup } from 'solid-js';
import { fetchKlines } from '../api/binance.js';
import { SYMBOL_CONFIG } from '../config/api.js';
import { CACHE_CONFIG } from '../config/cache.js';


export function useChartData(symbol = SYMBOL_CONFIG.DEFAULT, maxPoints = 60) {
    const [data, setData] = createSignal([]);
    const [loading, setLoading] = createSignal(true);
    const [error, setError] = createSignal(null);

    const CACHE_KEY = `${CACHE_CONFIG.KEY_PREFIX}${symbol}`;
    let isMounted = true;

    const loadData = async () => {
        try {
            setLoading(true);
            setError(null);
            const klines = await fetchKlines(symbol, maxPoints);
            if (isMounted) {
                setData(klines);
                saveCache(klines);
            }
        } catch (err) {
            if (isMounted) {
                setError(err.message);
                loadFromCache();
            }
        } finally {
            if (isMounted) {
                setLoading(false);
            }
        }
    };

    const saveCache = (data) => {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ data, time: Date.now() }));
        } catch (err) {
            console.warn('[useChartData] Failed to save cache:', err);
        }
    };

    const loadFromCache = () => {
        try {
            const cached = localStorage.getItem(CACHE_KEY);
            if (cached) {
                const { data: cachedData, time } = JSON.parse(cached);
                if (Date.now() - time < CACHE_CONFIG.AGE) {
                    setData(cachedData);
                }
            }
        } catch (err) {
            console.warn('[useChartData] Не удалось загрузить кэш:', err);
        }
    };

    let updateInterval;
    const scheduleUpdate = () => {
        const now = new Date();
        const nextMinute = new Date(now);
        nextMinute.setSeconds(0, 0);
        nextMinute.setMinutes(nextMinute.getMinutes() + 1);
        const delay = nextMinute.getTime() - now.getTime();

        updateInterval = setTimeout(() => {
            loadData();
            scheduleUpdate();
        }, delay);
    };

    onMount(() => {
        loadFromCache();
        loadData();
        scheduleUpdate();

        onCleanup(() => {
            isMounted = false;
            if (updateInterval) clearTimeout(updateInterval);
        });
    });

    return { data, loading, error };
}
