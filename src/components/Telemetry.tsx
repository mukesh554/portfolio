import { useEffect, useRef, useState } from 'react';
import './Telemetry.css';

interface Stat {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
}

const STATS: Stat[] = [
  { label: 'ENGINEERS SERVED', value: 200, suffix: '+' },
  { label: 'VALIDATION TIME CUT', value: 40, suffix: '%' },
  { label: 'PAGE LOAD IMPROVEMENT', value: 10, suffix: '×' },
  { label: 'ROWS RENDERED', value: 100, suffix: 'K+' },
  { label: 'YEARS SHIPPING', value: 8, suffix: '' },
];

function useCountUp(target: number, decimals: number, active: boolean) {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;
    let frame: number;
    const duration = 1200;
    const step = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const progress = Math.min((ts - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return value.toFixed(decimals);
}

function TelemetryValue({ stat, active }: { stat: Stat; active: boolean }) {
  const display = useCountUp(stat.value, stat.decimals ?? 0, active);
  return (
    <div className="telemetry-cell">
      <div className="telemetry-value">
        <span className="telemetry-blip" aria-hidden="true" />
        {stat.prefix}{display}{stat.suffix}
      </div>
      <div className="telemetry-label">{stat.label}</div>
    </div>
  );
}

export default function Telemetry() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="telemetry" ref={ref} role="group" aria-label="Career metrics">
      <div className="telemetry-scan" aria-hidden="true" />
      {STATS.map((stat) => (
        <TelemetryValue key={stat.label} stat={stat} active={active} />
      ))}
    </div>
  );
}
