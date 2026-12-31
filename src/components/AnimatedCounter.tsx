import React, { useEffect, useState } from 'react';
import { parseCounterSpec } from '../utils/siteHelpers';

interface AnimatedCounterProps {
  rawSpec: string;
  label: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ rawSpec, label }) => {
  const parsed = parseCounterSpec(rawSpec);
  const [count, setCount] = useState(parsed.targetNumber);

  useEffect(() => {
    if (!parsed.hasValue || parsed.targetNumber <= 0) return;

    let current = Math.max(1, Math.floor(parsed.targetNumber * 0.5));
    setCount(current);

    const durationMs = 280;
    const steps = Math.min(parsed.targetNumber - current, 12);
    if (steps <= 0) {
      setCount(parsed.targetNumber);
      return;
    }

    const increment = (parsed.targetNumber - current) / steps;
    const intervalTime = Math.max(16, Math.floor(durationMs / steps));

    const timer = window.setInterval(() => {
      current += increment;
      if (current >= parsed.targetNumber) {
        setCount(parsed.targetNumber);
        window.clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, intervalTime);

    return () => window.clearInterval(timer);
  }, [parsed.hasValue, parsed.targetNumber]);

  if (!parsed.hasValue) return null;

  const formattedSuffix = parsed.suffix
    ? parsed.suffix.startsWith('+')
      ? parsed.suffix
      : ` ${parsed.suffix}`
    : '+';

  return (
    <div className="w-full min-w-0 rounded-2xl bg-[#F4F6FA] border border-slate-200/90 p-4 sm:p-5">
      <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#D63B3B] tabular-nums tracking-tight break-words">
        {parsed.targetNumber > 0 ? `${count}${formattedSuffix}` : parsed.rawDisplay}
      </div>
      <div className="mt-1 text-xs font-semibold text-[#14213D] uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
};
