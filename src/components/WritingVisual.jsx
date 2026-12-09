// Draws the Task 1 visual (line graph, bar chart, pie charts, process
// diagram, map) from plain data in src/data/writingTasks.js. Pure SVG, no
// chart library. Series are told apart by colour AND marker/pattern so the
// charts stay readable without colour.

const SERIES = ["#2563eb", "#d97706", "#0f766e", "#9333ea", "#be123c"];
const TONES = {
  grey: "#9ca3af",
  sand: "#e5c07b",
  blue: "#93b4e6",
  green: "#86c79a",
  water: "#7dc4e8",
};

function niceMax(v) {
  const steps = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
  return steps.find((s) => s >= v) || Math.ceil(v / 100) * 100;
}

function AxisChart({ visual }) {
  const W = 640;
  const H = 320;
  const m = { l: 52, r: 16, t: 16, b: 40 };
  const iw = W - m.l - m.r;
  const ih = H - m.t - m.b;
  const all = visual.series.flatMap((s) => s.values);
  const max = niceMax(Math.max(...all));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(max * f));
  const n = visual.xLabels.length;
  const y = (v) => m.t + ih - (v / max) * ih;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={visual.caption} className="wr-visual__svg">
      {ticks.map((tk) => (
        <g key={tk}>
          <line x1={m.l} x2={W - m.r} y1={y(tk)} y2={y(tk)} className="wr-visual__grid" />
          <text x={m.l - 8} y={y(tk) + 4} textAnchor="end" className="wr-visual__tick">{tk}</text>
        </g>
      ))}
      {visual.kind === "line"
        ? visual.xLabels.map((l, i) => {
            const x = m.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw);
            return <text key={l} x={x} y={H - 14} textAnchor="middle" className="wr-visual__tick">{l}</text>;
          })
        : visual.xLabels.map((l, i) => {
            const x = m.l + ((i + 0.5) / n) * iw;
            return <text key={l} x={x} y={H - 14} textAnchor="middle" className="wr-visual__tick">{l}</text>;
          })}

      {visual.kind === "line" &&
        visual.series.map((s, si) => {
          const pts = s.values.map((v, i) => [m.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw), y(v)]);
          return (
            <g key={s.name}>
              <polyline
                fill="none"
                stroke={SERIES[si % SERIES.length]}
                strokeWidth="2.5"
                strokeDasharray={si % 2 ? "7 4" : undefined}
                points={pts.map((p) => p.join(",")).join(" ")}
              />
              {pts.map((p, i) =>
                si % 2 ? (
                  <rect key={i} x={p[0] - 4} y={p[1] - 4} width="8" height="8" fill={SERIES[si % SERIES.length]} />
                ) : (
                  <circle key={i} cx={p[0]} cy={p[1]} r="4" fill={SERIES[si % SERIES.length]} />
                ),
              )}
            </g>
          );
        })}

      {visual.kind === "bar" &&
        visual.series.map((s, si) => {
          const groupW = (iw / n) * 0.78;
          const bw = groupW / visual.series.length;
          return (
            <g key={s.name}>
              {s.values.map((v, i) => {
                const gx = m.l + ((i + 0.5) / n) * iw - groupW / 2;
                return (
                  <rect
                    key={i}
                    x={gx + si * bw + 1}
                    y={y(v)}
                    width={bw - 2}
                    height={m.t + ih - y(v)}
                    fill={SERIES[si % SERIES.length]}
                  />
                );
              })}
            </g>
          );
        })}
      <text x="14" y={m.t + 6} className="wr-visual__tick" transform={`rotate(-90 14 ${m.t + ih / 2})`} textAnchor="middle" dy={-2}>
        {visual.yLabel}
      </text>
    </svg>
  );
}

function PieChart({ chart }) {
  const total = chart.slices.reduce((a, s) => a + s.value, 0);
  const R = 90;
  let acc = 0;
  const arcs = chart.slices.map((s, i) => {
    const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    acc += s.value;
    const a1 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (a) => [100 + R * Math.cos(a), 100 + R * Math.sin(a)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    const mid = (a0 + a1) / 2;
    return {
      key: s.label,
      d: `M100 100 L${x0} ${y0} A${R} ${R} 0 ${large} 1 ${x1} ${y1} Z`,
      fill: SERIES[i % SERIES.length],
      lx: 100 + R * 0.62 * Math.cos(mid),
      ly: 100 + R * 0.62 * Math.sin(mid),
      value: s.value,
    };
  });
  return (
    <figure className="wr-visual__pie">
      <svg viewBox="0 0 200 200" role="img" aria-label={`${chart.title}: ${chart.slices.map((s) => `${s.label} ${s.value}%`).join(", ")}`}>
        {arcs.map((a) => (
          <g key={a.key}>
            <path d={a.d} fill={a.fill} stroke="var(--white, #fff)" strokeWidth="2" />
            {a.value >= 6 && (
              <text x={a.lx} y={a.ly + 4} textAnchor="middle" className="wr-visual__pielabel">{a.value}%</text>
            )}
          </g>
        ))}
      </svg>
      <figcaption>{chart.title}</figcaption>
    </figure>
  );
}

function Process({ steps }) {
  return (
    <ol className="wr-visual__process">
      {steps.map((s, i) => (
        <li key={i}>
          <span className="wr-visual__stepno">{i + 1}</span>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

function MapPanel({ panel }) {
  const U = 44;
  return (
    <figure className="wr-visual__map">
      <svg viewBox={`0 0 ${9 * U} ${5 * U}`} role="img" aria-label={`${panel.title}: ${panel.items.map((i) => i.label).join(", ")}`}>
        <rect width={9 * U} height={5 * U} fill="none" stroke="var(--line, #ccc)" />
        {panel.items.map((it) => (
          <g key={it.label + it.x + it.y}>
            <rect
              x={it.x * U + 2}
              y={it.y * U + 2}
              width={it.w * U - 4}
              height={it.h * U - 4}
              rx="4"
              fill={TONES[it.tone] || TONES.grey}
              stroke="#1f2937"
              strokeOpacity="0.35"
            />
            {it.w >= 2 ? (
              <text x={it.x * U + (it.w * U) / 2} y={it.y * U + (it.h * U) / 2 + 4} textAnchor="middle" className="wr-visual__maplabel">
                {it.label}
              </text>
            ) : (
              <text
                x={it.x * U + (it.w * U) / 2}
                y={it.y * U + (it.h * U) / 2}
                textAnchor="middle"
                className="wr-visual__maplabel"
                transform={`rotate(-90 ${it.x * U + (it.w * U) / 2} ${it.y * U + (it.h * U) / 2})`}
              >
                {it.label}
              </text>
            )}
          </g>
        ))}
        <text x={9 * U - 14} y="16" textAnchor="middle" className="wr-visual__tick">N ↑</text>
      </svg>
      <figcaption>{panel.title}</figcaption>
    </figure>
  );
}

export default function WritingVisual({ visual }) {
  if (!visual) return null;
  const legend = visual.series?.map((s, i) => ({ label: s.name, color: SERIES[i % SERIES.length] }));
  const pieLegend = visual.charts?.[0]?.slices.map((s, i) => ({ label: s.label, color: SERIES[i % SERIES.length] }));
  const key = legend || pieLegend;

  return (
    <figure className="wr-visual">
      <figcaption className="wr-visual__caption">{visual.caption}</figcaption>
      {(visual.kind === "line" || visual.kind === "bar") && <AxisChart visual={visual} />}
      {visual.kind === "pie" && (
        <div className="wr-visual__pies">{visual.charts.map((c) => <PieChart key={c.title} chart={c} />)}</div>
      )}
      {visual.kind === "process" && <Process steps={visual.steps} />}
      {visual.kind === "map" && (
        <div className="wr-visual__maps">{visual.panels.map((p) => <MapPanel key={p.title} panel={p} />)}</div>
      )}
      {key && (
        <ul className="wr-visual__legend">
          {key.map((k) => (
            <li key={k.label}>
              <i style={{ background: k.color }} />
              {k.label}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
