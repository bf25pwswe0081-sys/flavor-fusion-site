import { useCountdown } from '../hooks/useCountdown';
import { padTwo } from '../utils/format';

export default function CountdownTimer() {
  const { hours, minutes, seconds } = useCountdown();

  const units = [
    { label: 'Hours', value: padTwo(hours) },
    { label: 'Mins', value: padTwo(minutes) },
    { label: 'Secs', value: padTwo(seconds) },
  ];

  return (
    <div className="inline-flex items-center gap-2.5" aria-label="Special offer countdown">
      {units.map((unit, idx) => (
        <div key={unit.label} className="flex items-center gap-2.5">
          <div className="flex min-w-[60px] flex-col items-center rounded-2xl border border-white/15 bg-white/10 px-3 py-2 backdrop-blur-md">
            <span className="font-display text-xl font-bold tabular-nums text-white sm:text-2xl">
              {unit.value}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-white/75">
              {unit.label}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span className="font-display text-lg font-bold text-brand-orange">:</span>
          )}
        </div>
      ))}
    </div>
  );
}

