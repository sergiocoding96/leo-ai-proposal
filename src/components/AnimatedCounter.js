import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const AnimatedCounter = ({
  end,
  start = 0,
  duration = 2,
  prefix = '',
  suffix = '',
  decimals = 0,
  separator = '.',
  decimal = ',',
  className = '',
  preserveValue = false
}) => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  return (
    <span ref={ref} className={className}>
      {inView ? (
        <CountUp
          start={start}
          end={end}
          duration={duration}
          prefix={prefix}
          suffix={suffix}
          decimals={decimals}
          separator={separator}
          decimal={decimal}
          preserveValue={preserveValue}
        />
      ) : (
        <span>{prefix}0{suffix}</span>
      )}
    </span>
  );
};

export default AnimatedCounter;
