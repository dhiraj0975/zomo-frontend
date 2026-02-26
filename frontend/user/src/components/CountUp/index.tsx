import React, { useEffect, useState } from 'react';

interface CountUpProps {
  end: number;
  duration?: number;
  start?: number;
  formatValue?: (value: number) => string;
}

const CountUp: React.FC<CountUpProps> = ({
  end,
  duration = 2,
  start = 0,
  formatValue = (value) => value.toString(),
}) => {
  const [count, setCount] = useState(start);

  useEffect(() => {
    const startTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const newCount = Math.round(start + (end - start) * progress);

      setCount(newCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, start]);

  return <div>{formatValue(count)}</div>;
};

export default CountUp;
