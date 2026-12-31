import { useLanguage } from '../../hooks/useLanguage';

function heatLevel(count) {
  if (!count || count <= 0) return 0;
  if (count <= 3) return 1;
  if (count <= 8) return 2;
  if (count <= 15) return 3;
  return 4;
}

export default function StudyChart({ days, days14 = [] }) {
  const { pick } = useLanguage();
  const max = Math.max(10, ...days.map((d) => d.count));
  const heat = days14.length ? days14 : days;
  const activeDays = heat.filter((d) => d.count > 0).length;

  return (
    <div className="card" style={{ padding: 26 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
        <div>
          <h3>📈 {pick('Hoạt động học tập 14 ngày', '近 14 天学习热力图与趋势')}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 2 }}>
            {pick(`Bạn đã học ${activeDays} / ${heat.length} ngày gần đây`, `近期已坚持学习 ${activeDays} / ${heat.length} 天`)}
          </p>
        </div>
        <div className="heatmap-legend" aria-hidden="true">
          <small>{pick('Ít', '少')}</small>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span key={lvl} className={`heatmap-cell heat-${lvl}`} />
          ))}
          <small>{pick('Nhiều', '多')}</small>
        </div>
      </div>

      <div className="heatmap-grid" role="list" aria-label={pick('Bản đồ nhiệt 14 ngày', '14天学习热力图')}>
        {heat.map((d) => (
          <div
            key={d.date}
            role="listitem"
            className={`heatmap-tile heat-${heatLevel(d.count)}`}
            title={`${d.label}: ${d.count}`}
          >
            <span className="heatmap-date">{d.label}</span>
            <strong className="heatmap-count">{d.count}</strong>
          </div>
        ))}
      </div>

      <div className="chart-bars-wrap" style={{ marginTop: 18 }}>
        {days.map((d, i) => (
          <div key={i} className="chart-col">
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: d.count > 0 ? 'var(--brand-primary)' : 'var(--text-muted)' }}>
              {d.count}
            </span>
            <div
              className="chart-bar"
              style={{
                height: d.count > 0 ? `${Math.max(12, Math.round((d.count / max) * 100))}%` : '6%',
                opacity: d.count > 0 ? 1 : 0.25
              }}
            />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
