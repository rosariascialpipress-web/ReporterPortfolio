import { useId } from 'react';

interface WavyMarqueeProps {
  text: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function WavyMarquee({ text, onClick, ariaLabel }: WavyMarqueeProps) {
  const pathId = useId().replace(/:/g, '');
  const repeated = Array.from({ length: 12 }, () => `${text}   •   `).join('');

  return (
    <div className="w-full overflow-hidden py-4 md:py-6 select-none">
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel || text}
        className="group block w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBEE78]"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-[76px] sm:h-[94px] md:h-[112px] overflow-visible"
        >
          <defs>
            {/* Continuous periodic double-cycle sine wave for seamless marquee glide */}
            <path
              id={pathId}
              d="M -360 60 Q -180 12 0 60 T 360 60 T 720 60 T 1080 60 T 1440 60 T 1800 60 T 2160 60"
            />
          </defs>
          <text
            fill="#FBEE78"
            className="font-bold tracking-tight transition-opacity duration-200 group-hover:opacity-90"
            style={{ fontSize: '31px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {repeated}
              <animate
                attributeName="startOffset"
                from="-25%"
                to="0%"
                dur="18s"
                repeatCount="indefinite"
              />
            </textPath>
          </text>
        </svg>
      </button>
    </div>
  );
}
