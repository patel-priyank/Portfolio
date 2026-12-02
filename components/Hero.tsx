import type { CSSProperties } from 'react';

import { BracketsCurlyIcon, CalendarCheckIcon, CheckCircleIcon, MapPinIcon } from '@phosphor-icons/react/dist/ssr';

const sparkleSet = [
  { top: '0%', left: '14%', size: 14, delay: 0, duration: 2.8 },
  { top: '0%', left: '58%', size: 11, delay: 1.1, duration: 2.4 },
  { top: '100%', left: '36%', size: 12, delay: 0.6, duration: 3 },
  { top: '100%', left: '82%', size: 15, delay: 1.8, duration: 2.6 },
  { top: '40%', left: '100%', size: 12, delay: 2.4, duration: 3.2 },
  { top: '65%', left: '0%', size: 10, delay: 1.5, duration: 2.2 }
];

const highlights = [
  {
    icon: <BracketsCurlyIcon weight="bold" />,
    text: 'Full stack developer',
    sparkles: null
  },
  {
    icon: <CalendarCheckIcon weight="bold" />,
    text: '5+ years of experience',
    sparkles: null
  },
  {
    icon: <MapPinIcon weight="bold" />,
    text: 'Bengaluru, India',
    sparkles: null
  },
  {
    icon: <CheckCircleIcon weight="bold" />,
    text: 'Available immediately',
    sparkles: sparkleSet
  }
];

const Hero = () => {
  return (
    <>
      {highlights.map((highlight, index) => (
        <div
          key={index}
          data-reveal
          className={`border w-full flex gap-2 items-center max-w-3xs sm:max-w-none bg-(--bg-alt) rounded-xl p-4 text-(--text-muted) relative ${highlight.sparkles ? 'border-(--accent)/25' : 'border-(--text-muted)/12.5'}`}
        >
          <span className="text-lg">{highlight.icon}</span>
          <span className="text-sm truncate">{highlight.text}</span>
          {highlight.sparkles?.map((sparkle, i) => (
            <span
              key={i}
              aria-hidden
              className="sparkle"
              style={
                {
                  'top': sparkle.top,
                  'left': sparkle.left,
                  '--size': `${sparkle.size}px`,
                  '--delay': `${sparkle.delay}s`,
                  '--duration': `${sparkle.duration}s`
                } as CSSProperties
              }
            />
          ))}
        </div>
      ))}
    </>
  );
};

export default Hero;
