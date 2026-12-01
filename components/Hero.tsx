import { BracketsCurlyIcon, CalendarCheckIcon, CheckCircleIcon, MapPinIcon } from '@phosphor-icons/react/dist/ssr';

const highlights = [
  {
    icon: <BracketsCurlyIcon weight="bold" />,
    text: 'Full stack developer',
    glow: false
  },
  {
    icon: <CalendarCheckIcon weight="bold" />,
    text: '5+ years of experience',
    glow: false
  },
  {
    icon: <MapPinIcon weight="bold" />,
    text: 'Bengaluru, India',
    glow: true
  },
  {
    icon: <CheckCircleIcon weight="bold" />,
    text: 'Available immediately',
    glow: true
  }
];

const Hero = () => {
  return (
    <>
      {highlights.map((highlight, index) => (
        <div
          key={index}
          data-reveal
          className={`border border-(--text-muted)/12.5 w-full flex gap-2 max-w-3xs sm:max-w-none bg-(--bg-alt) rounded-xl p-4 text-(--text-muted) ${highlight.glow ? 'border-spin' : ''}`}
        >
          <span className="mt-0.5">{highlight.icon}</span>
          <span className="text-sm truncate">{highlight.text}</span>
          {highlight.glow && <span aria-hidden className="border-spin-glow" />}
        </div>
      ))}
    </>
  );
};

export default Hero;
