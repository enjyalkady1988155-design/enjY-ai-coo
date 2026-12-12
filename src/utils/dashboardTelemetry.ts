import type { ExecutionLog } from '../types';

export interface DashboardChartPoint {
  id: string;
  index: number;
  time: string;
  fullTime: string;
  latency: number | null;
  frequency: number;
  status: ExecutionLog['status'];
  action: string;
  project: string;
}

export interface DashboardTelemetryMetrics {
  avgLatency: number | null;
  peakLatency: number | null;
  minLatency: number | null;
  successRate: number | null;
  totalRuns: number;
}

export function buildDashboardTelemetry(logs: ExecutionLog[]): {
  chartData: DashboardChartPoint[];
  metrics: DashboardTelemetryMetrics;
} {
  const sorted = [...(logs || [])].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
  );

  const chartData = sorted.map((log, index): DashboardChartPoint => {
    const dateObj = new Date(log.timestamp);
    const validTimestamp = !Number.isNaN(dateObj.getTime());
    const timeStr = validTimestamp
      ? dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : `T-${index + 1}`;
    const latency = typeof log.durationMs === 'number' && Number.isFinite(log.durationMs) && log.durationMs >= 0
      ? log.durationMs
      : null;

    return {
      id: log.id,
      index: index + 1,
      time: timeStr,
      fullTime: validTimestamp ? dateObj.toLocaleTimeString() : timeStr,
      latency,
      frequency: index + 1,
      status: log.status,
      action: log.action,
      project: log.project || 'Core Agent',
    };
  });

  const latencies = chartData
    .map((point) => point.latency)
    .filter((latency): latency is number => latency !== null);
  const successRate = chartData.length > 0
    ? Math.round((chartData.filter((point) => point.status === 'success').length / chartData.length) * 100)
    : null;

  return {
    chartData,
    metrics: {
      avgLatency: latencies.length ? Math.round(latencies.reduce((sum, value) => sum + value, 0) / latencies.length) : null,
      peakLatency: latencies.length ? Math.max(...latencies) : null,
      minLatency: latencies.length ? Math.min(...latencies) : null,
      successRate,
      totalRuns: chartData.length,
    },
  };
}
