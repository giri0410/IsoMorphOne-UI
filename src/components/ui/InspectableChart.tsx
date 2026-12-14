import { useRef, useState, type PointerEvent } from 'react';
import { CHART_H, CHART_W, monthLabel, pathPoints, valueAt, type PerformanceRange } from '@/data/performance';
import { EquityChart } from './EquityChart';
import styles from './InspectableChart.module.css';

interface Props {
  range: PerformanceRange;
  /** Multiplier on the ₹1 Lakh model (capital tier). */
  scale: number;
  height?: number;
  format: (rupees: number) => string;
}

/**
 * Equity chart with value labels, end markers and a hover / touch / keyboard readout of each month.
 * Overlays are HTML positioned in %, so they stay round while the SVG stretches.
 */
export function InspectableChart({ range, scale, height = 240, format }: Props) {
  const pod = pathPoints(range.pod);
  const index = pathPoints(range.index);
  const last = pod.length - 1;
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const pick = (e: PointerEvent<HTMLDivElement>) => {
    const r = box.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * CHART_W;
    setHover(Math.max(0, Math.min(last, Math.round((x / CHART_W) * last))));
  };
  const onKey = (e: React.KeyboardEvent) => {
    const i = hover ?? last;
    if (e.key === 'ArrowLeft') setHover(Math.max(0, i - 1));
    else if (e.key === 'ArrowRight') setHover(Math.min(last, i + 1));
    else if (e.key === 'Escape') setHover(null);
    else return;
    e.preventDefault();
  };

  const pct = (p: { x: number; y: number }) => ({ left: `${(p.x / CHART_W) * 100}%`, top: `${(p.y / CHART_H) * 100}%` });
  const i = hover ?? last;
  const podVal = valueAt(range, pod[i].y) * scale;
  const idxVal = valueAt(range, index[i].y) * scale;

  return (
    <div className={styles.wrap}>
      <div className={styles.yAxis} style={{ height }} aria-hidden="true">
        <span className="num" style={{ top: `${(pod[last].y / CHART_H) * 100}%` }}>{format(valueAt(range, pod[last].y) * scale)}</span>
        <span className="num" style={{ top: `${(range.baseY / CHART_H) * 100}%` }}>{format(100000 * scale)}</span>
      </div>
      <div className={styles.plot}>
        <div ref={box} className={styles.area} style={{ height }} tabIndex={0} role="group"
          aria-label={`Monthly value. Use left and right arrow keys. ${monthLabel(range, i)}: pod ${format(podVal)}, Nifty 500 ${format(idxVal)}.`}
          onPointerMove={pick} onPointerDown={pick} onPointerLeave={() => setHover(null)} onKeyDown={onKey} onBlur={() => setHover(null)}>
          <EquityChart podPath={range.pod} indexPath={range.index} height={height} gridLines animate label="" />
          {hover !== null && <span className={styles.rule} style={{ left: pct(pod[i]).left }} />}
          <span className={`${styles.dot} ${styles.dotIndex}`} style={pct(index[i])} />
          <span className={`${styles.dot} ${styles.dotPod}`} style={pct(pod[i])} />
          {hover !== null && (
            <div className={styles.tip} style={{ left: pct(pod[i]).left, transform: `translateX(${i > last * 0.7 ? '-100%' : i < last * 0.3 ? '0' : '-50%'})` }}>
              <span className={styles.tipMonth}>{monthLabel(range, i)}</span>
              <span className="num"><i className={styles.keyPod} />{format(podVal)}</span>
              <span className="num"><i className={styles.keyIndex} />{format(idxVal)}</span>
            </div>
          )}
        </div>
        <div className={styles.xAxis} aria-hidden="true">
          <span>{range.from}</span>
          <span>{range.to}</span>
        </div>
      </div>
    </div>
  );
}
