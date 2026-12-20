import React, { useMemo } from 'react';

export const Snowfall: React.FC = () => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 46 }, (_, index) => ({
        left: `${(index * 37) % 100}%`,
        delay: `${(index % 13) * -1.7}s`,
        duration: `${9 + (index % 9)}s`,
        size: `${3 + (index % 4)}px`,
        opacity: 0.35 + (index % 5) * 0.11,
      })),
    []
  );

  return (
    <div className="winter-snowfall" aria-hidden="true">
      <div className="winter-snow-accumulation" />
      {flakes.map((flake, index) => (
        <span
          className="winter-snowflake"
          key={index}
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }}
        />
      ))}
    </div>
  );
};
