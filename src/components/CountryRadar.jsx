import React, { useState, useEffect } from 'react';


export default function CountryRadar() {
  const [sweepAngle, setSweepAngle] = useState(0);
  const [activatedCountries, setActivatedCountries] = useState(new Set());
  const [isAnimating, setIsAnimating] = useState(true);


  const countries = [
    { name: 'India', angle: 50, distance: 70, flag: '/assets/ind.svg', color: '#FF9933' },
    { name: 'UAE', angle: 90, distance: 55, flag: '/assets/uae.svg', color: '#00732F' },
    { name: 'Australia', angle: 140, distance: 75, flag: '/assets/aus.svg', color: '#012169' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSweepAngle(prev => {
        if (!isAnimating) return prev;

        const newAngle = prev + 1.5;

        // Check if sweep passed through any country
        countries.forEach((country) => {
          if (prev < country.angle && newAngle >= country.angle) {
            setActivatedCountries(current => new Set([...current, country.name]));
          }
        });

        // When sweep completes the semicircle
        if (newAngle >= 180) {
          setIsAnimating(false);
          setTimeout(() => {
            setActivatedCountries(new Set());
            setSweepAngle(0);
            setTimeout(() => setIsAnimating(true), 300);
          }, 800);
          return 180;
        }

        return newAngle;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isAnimating]);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <svg
        width="100%"
        height="100%"
        viewBox="200 150 800 500"
        preserveAspectRatio="xMidYMid meet"
        style={{ maxWidth: '1200px' }}
      >
        <defs>
          {/* Gradient for sweep effect - fading trail */}
          <linearGradient id="sweepGradient" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1f5b9b" stopOpacity="0" />
            <stop offset="70%" stopColor="#1f5b9b" stopOpacity="0.3" />
            <stop offset="90%" stopColor="#4a7ec2" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8fb4df" stopOpacity="0.8" />
          </linearGradient>

          {/* Radial gradient for glow */}
          <radialGradient id="glowGradient">
            <stop offset="0%" stopColor="#1f5b9b" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#1f5b9b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#1f5b9b" stopOpacity="0" />
          </radialGradient>

          {/* Filter for blur/glow effect */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Strong glow for sweep line */}
          <filter id="strongGlow">
            <feGaussianBlur stdDeviation="5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background semicircles */}
        {[20, 40, 60, 80, 100].map((percent, i) => {
          const radius = 300 * percent / 100;
          return (
            <path
              key={`circle-${i}`}
              d={`M ${600 - radius} 550 A ${radius} ${radius} 0 0 1 ${600 + radius} 550`}
              fill="none"
              stroke="rgba(74, 126, 194, 0.15)"
              strokeWidth="1"
            />
          );
        })}

        {/* Radial lines - only for semicircle (0 to 180 degrees) */}
        {Array.from({ length: 13 }, (_, i) => {
          const angle = i * 15;
          const rad = (angle) * Math.PI / 180;
          const x = 600 + 300 * Math.cos(rad);
          const y = 550 - 300 * Math.sin(rad);
          return (
            <line
              key={`line-${i}`}
              x1="600"
              y1="550"
              x2={x}
              y2={y}
              stroke="rgba(74, 126, 194, 0.1)"
              strokeWidth="1"
            />
          );
        })}

        {/* Sweep effect with gradient trail */}
        <g>
          {/* Create multiple sweep layers for gradient effect */}
          {[
            { offset: 0, opacity: 0.9, color: '#8fb4df' },
            { offset: 5, opacity: 0.75, color: '#6b98cf' },
            { offset: 10, opacity: 0.6, color: '#4a7ec2' },
            { offset: 15, opacity: 0.45, color: '#356bab' },
            { offset: 20, opacity: 0.3, color: '#28578c' },
            { offset: 25, opacity: 0.18, color: '#1f4a75' },
            { offset: 30, opacity: 0.1, color: '#18395b' },
            { offset: 35, opacity: 0.05, color: '#122a42' },
          ].map((layer, index) => {
            const angle1 = Math.max(0, sweepAngle - layer.offset);
            const angle2 = sweepAngle;

            if (angle1 >= angle2) return null;

            const x1 = 600 + 300 * Math.cos(angle1 * Math.PI / 180);
            const y1 = 550 - 300 * Math.sin(angle1 * Math.PI / 180);
            const x2 = 600 + 300 * Math.cos(angle2 * Math.PI / 180);
            const y2 = 550 - 300 * Math.sin(angle2 * Math.PI / 180);

            const largeArc = (angle2 - angle1) > 180 ? 1 : 0;

            return (
              <path
                key={index}
                d={`M 600 550 L ${x2} ${y2} A 300 300 0 ${largeArc} 0 ${x1} ${y1} Z`}
                fill={layer.color}
                opacity={layer.opacity}
                filter={index === 0 ? "url(#strongGlow)" : "url(#glow)"}
              />
            );
          })}

          {/* Bright sweep line at the front */}
          <line
            x1="600"
            y1="550"
            x2={600 + 300 * Math.cos(sweepAngle * Math.PI / 180)}
            y2={550 - 300 * Math.sin(sweepAngle * Math.PI / 180)}
            stroke="#8fb4df"
            strokeWidth="3"
            opacity="0.9"
            filter="url(#strongGlow)"
          />
        </g>

        {/* Country markers - only show if activated */}
        {countries.map((country) => {
          const isActive = activatedCountries.has(country.name);

          const angleRad = country.angle * Math.PI / 180;
          const radius = 300 * country.distance / 100;
          const pos = {
            x: 600 + radius * Math.cos(angleRad),
            y: 550 - radius * Math.sin(angleRad)
          };

          return (
            <g
              key={country.name}
              style={{
                opacity: isActive ? 1 : 0,
                transform: isActive ? 'scale(1)' : 'scale(0)',
                transformOrigin: `${pos.x}px ${pos.y}px`,
                transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            >
              {/* Glow circle */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r="40"
                fill="url(#glowGradient)"
                opacity="0.6"
              />

              {/* Outer ring */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r="30"
                fill="none"
                stroke={country.color}
                strokeWidth="2"
                opacity="0.5"
              />

              {/* Inner circle with flag */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r="25"
                fill="rgba(26, 26, 62, 0.9)"
                stroke={country.color}
                strokeWidth="2"
              />

              {/* Country flag */}
              <image
                href={country.flag}
                x={pos.x - 12}
                y={pos.y - 12}
                width={24}
                height={24}
              />

              {/* Country name below */}
              <text
                x={pos.x}
                y={pos.y + 50}
                textAnchor="middle"
                fill="currentColor"
                className="text-foreground"
                fontSize="14"
                fontWeight="500"
                opacity="0.9"
              >
                {country.name}
              </text>
            </g>
          );
        })}

        {/* Center logo circle */}
        <g>
          <circle
            cx="600"
            cy="550"
            r="60"
            fill="rgba(31, 91, 155, 0.2)"
            filter="url(#glow)"
          />
          <circle
            cx="600"
            cy="550"
            r="45"
            fill="#dbdbdbff"
            stroke="#1f5b9b"
            strokeWidth="3"
          />
          <image
            href="/assets/brokbuddy_logo.png"
            x="570"
            y="520"
            width="60"
            height="60"
          />
        </g>

        {/* Bottom base line */}
        <line
          x1="300"
          y1="550"
          x2="900"
          y2="550"
          stroke="rgba(31, 91, 155, 0.3)"
          strokeWidth="2"
        />

        {/* Tick marks on base */}
        {Array.from({ length: 13 }, (_, i) => {
          const x = 300 + (600 / 12) * i;
          return (
            <line
              key={`tick-${i}`}
              x1={x}
              y1="545"
              x2={x}
              y2="555"
              stroke="rgba(31, 91, 155, 0.3)"
              strokeWidth="1"
            />
          );
        })}
      </svg>
    </div>
  );
}
