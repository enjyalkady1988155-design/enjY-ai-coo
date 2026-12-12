import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDashboardTelemetry } from '../src/utils/dashboardTelemetry';

const baseLog = {
  id: 'run-1',
  timestamp: '2026-10-30T12:00:00.000Z',
  action: 'run test',
  status: 'success' as const,
  details: 'verified test event',
  project: 'JARVIS',
};

test('does not invent latency when execution duration is missing', () => {
  const result = buildDashboardTelemetry([baseLog]);
  assert.equal(result.chartData[0].latency, null);
  assert.equal(result.metrics.avgLatency, null);
  assert.equal(result.metrics.peakLatency, null);
  assert.equal(result.metrics.minLatency, null);
});

test('reports unknown success rate when there are no execution records', () => {
  const result = buildDashboardTelemetry([]);
  assert.equal(result.metrics.totalRuns, 0);
  assert.equal(result.metrics.successRate, null);
});

test('calculates latency and success rate only from observed execution records', () => {
  const result = buildDashboardTelemetry([
    { ...baseLog, id: 'run-1', durationMs: 100 },
    { ...baseLog, id: 'run-2', timestamp: '2026-10-30T12:01:00.000Z', status: 'failed' as const, durationMs: 300 },
    { ...baseLog, id: 'run-3', timestamp: '2026-10-30T12:02:00.000Z' },
  ]);
  assert.deepEqual(result.chartData.map((item) => item.latency), [100, 300, null]);
  assert.equal(result.metrics.avgLatency, 200);
  assert.equal(result.metrics.peakLatency, 300);
  assert.equal(result.metrics.minLatency, 100);
  assert.equal(result.metrics.successRate, 67);
  assert.equal(result.metrics.totalRuns, 3);
});
