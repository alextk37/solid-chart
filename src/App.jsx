import { createSignal, Switch, Match } from 'solid-js';
import { useChartData } from './hooks/useChartData.js';
import { APP_CONFIG, TEXTS } from './config/app.js';
import { SYMBOL_CONFIG } from './config/api.js';
import { CHART_DIMENSIONS } from './config/chart.js';
import LinearChart from './components/LinearChart.jsx';
import CandlestickChart from './components/CandlestickChart.jsx';
import ChartSwitcher from './components/ChartSwitcher.jsx';

function App() {
    const [chartType, setChartType] = createSignal(APP_CONFIG.DEFAULT_CHART_TYPE);
    const { data, loading, error } = useChartData(SYMBOL_CONFIG.DEFAULT, SYMBOL_CONFIG.DEFAULT_DATA_POINTS);

    const renderChart = () => {
        if (chartType() === APP_CONFIG.DEFAULT_CHART_TYPE) {
            return <LinearChart data={data} />;
        }
        return <CandlestickChart data={data} />;
    };

    return (
        <div class="app">
            <ChartSwitcher
                type={chartType}
                setType={setChartType}
                data={data}
            />

            <div class="chart-container" style={{ height: CHART_DIMENSIONS.CSS_HEIGHT }}>
                <Switch fallback={renderChart()}>
                    <Match when={loading()}>
                        <div class="loading">
                            <div class="spinner"></div>
                            <p>{TEXTS.LOADING}</p>
                        </div>
                    </Match>

                    <Match when={error()}>
                        <div class="error">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            <p>{error()}</p>
                            <button onClick={() => window.location.reload()}>{TEXTS.ERROR.RETRY}</button>
                        </div>
                    </Match>
                </Switch>
            </div>
        </div>
    );
}

export default App;
