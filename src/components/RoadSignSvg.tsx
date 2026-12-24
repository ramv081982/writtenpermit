import React from 'react';

interface RoadSignSvgProps {
  readonly code: string;
  readonly size?: number;
  readonly label?: string;
}

export default function RoadSignSvg({ code, size = 148, label }: RoadSignSvgProps) {
  const ariaProps = label
    ? { role: 'img' as const, 'aria-label': label }
    : { 'aria-hidden': true as const };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...ariaProps}
    >
      {code === 'stop' && (
        <>
          <polygon
            points="36,8 84,8 112,36 112,84 84,112 36,112 8,84 8,36"
            fill="#C8102E"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <polygon
            points="38,12 82,12 108,38 108,82 82,108 38,108 12,82 12,38"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <text x="60" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="29" fontWeight="800" fontFamily="sans-serif" letterSpacing="1">
            STOP
          </text>
        </>
      )}

      {code === 'yield' && (
        <>
          <polygon points="8,16 112,16 60,108" fill="#C8102E" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="24,26 96,26 60,90" fill="#FFFFFF" strokeLinejoin="round" />
          <text x="60" y="45" textAnchor="middle" fill="#C8102E" fontSize="12.5" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.4">
            YIELD
          </text>
        </>
      )}

      {code === 'do-not-enter' && (
        <>
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#14221E" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="42" fill="#C8102E" />
          <rect x="26" y="51" width="68" height="18" rx="2" fill="#FFFFFF" />
          <text x="60" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="sans-serif">
            DO NOT
          </text>
          <text x="60" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="800" fontFamily="sans-serif">
            ENTER
          </text>
        </>
      )}

      {code === 'wrong-way' && (
        <>
          <rect x="6" y="28" width="108" height="64" rx="8" fill="#C8102E" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="10" y="32" width="100" height="56" rx="5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <text x="60" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800" fontFamily="sans-serif">
            WRONG
          </text>
          <text x="60" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800" fontFamily="sans-serif">
            WAY
          </text>
        </>
      )}

      {code === 'one-way' && (
        <>
          <rect x="6" y="34" width="108" height="52" rx="6" fill="#111111" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="16,47 78,47 78,39 104,60 78,81 78,73 16,73" fill="#FFFFFF" />
          <text x="49" y="65" textAnchor="middle" fill="#111111" fontSize="12.5" fontWeight="800" fontFamily="sans-serif">
            ONE WAY
          </text>
        </>
      )}

      {code === 'no-u-turn' && (
        <>
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#14221E" strokeWidth="2.5" />
          <path d="M74 86V48C74 36 46 36 46 48V70" stroke="#111111" strokeWidth="9" strokeLinecap="butt" fill="none" />
          <polygon points="33,66 59,66 46,85" fill="#111111" />
          <circle cx="60" cy="60" r="38" stroke="#C8102E" strokeWidth="9" fill="none" />
          <line x1="33" y1="33" x2="87" y2="87" stroke="#C8102E" strokeWidth="9" />
        </>
      )}

      {code === 'no-left-turn' && (
        <>
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#14221E" strokeWidth="2.5" />
          <path d="M72 86V56C72 50 67 47 61 47H46" stroke="#111111" strokeWidth="9" fill="none" />
          <polygon points="49,35 49,59 31,47" fill="#111111" />
          <circle cx="60" cy="60" r="38" stroke="#C8102E" strokeWidth="9" fill="none" />
          <line x1="33" y1="33" x2="87" y2="87" stroke="#C8102E" strokeWidth="9" />
        </>
      )}

      {code === 'speed-limit' && (
        <>
          <rect x="18" y="8" width="84" height="104" rx="8" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <rect x="23" y="13" width="74" height="94" rx="5" fill="none" stroke="#111111" strokeWidth="2" />
          <text x="60" y="34" textAnchor="middle" fill="#111111" fontSize="14" fontWeight="800" fontFamily="sans-serif">
            SPEED
          </text>
          <text x="60" y="51" textAnchor="middle" fill="#111111" fontSize="14" fontWeight="800" fontFamily="sans-serif">
            LIMIT
          </text>
          <text x="60" y="92" textAnchor="middle" fill="#111111" fontSize="40" fontWeight="800" fontFamily="sans-serif">
            35
          </text>
        </>
      )}

      {code === 'school-zone' && (
        <>
          <polygon points="60,8 108,44 96,108 24,108 12,44" fill="#DDF000" stroke="#111111" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="60,13 102,46 91,103 29,103 18,46" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="48" cy="48" r="6" fill="#111111" />
          <path d="M48 55L44 76M48 55L55 66M44 76L38 92M44 76L53 92M48 61L36 69" stroke="#111111" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="72" cy="54" r="5" fill="#111111" />
          <path d="M72 60L69 78M72 60L80 69M69 78L64 92M69 78L76 92M72 64L60 66" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
        </>
      )}

      {code === 'railroad-advance' && (
        <>
          <circle cx="60" cy="60" r="50" fill="#FACC15" stroke="#111111" strokeWidth="3" />
          <circle cx="60" cy="60" r="45" fill="none" stroke="#111111" strokeWidth="2" />
          <line x1="25" y1="25" x2="95" y2="95" stroke="#111111" strokeWidth="8.5" />
          <line x1="95" y1="25" x2="25" y2="95" stroke="#111111" strokeWidth="8.5" />
          <text x="31" y="67" textAnchor="middle" fill="#111111" fontSize="26" fontWeight="900" fontFamily="sans-serif">
            R
          </text>
          <text x="89" y="67" textAnchor="middle" fill="#111111" fontSize="26" fontWeight="900" fontFamily="sans-serif">
            R
          </text>
        </>
      )}

      {code === 'railroad-crossbuck' && (
        <>
          <g transform="rotate(34 60 60)">
            <rect x="4" y="50" width="112" height="20" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="2.8" />
            <text x="27" y="63.5" textAnchor="middle" fill="#111111" fontSize="9.2" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.3">
              RAIL
            </text>
            <text x="93" y="63.5" textAnchor="middle" fill="#111111" fontSize="9.2" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.3">
              ROAD
            </text>
          </g>
          <g transform="rotate(-34 60 60)">
            <rect x="4" y="50" width="112" height="20" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="2.8" />
            <text x="60" y="63.5" textAnchor="middle" fill="#111111" fontSize="9.2" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.6">
              CROSSING
            </text>
          </g>
        </>
      )}

      {code === 'pedestrian-crossing' && (
        <>
          <polygon points="60,8 112,60 60,112 8,60" fill="#DDF000" stroke="#111111" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="60,14 106,60 60,106 14,60" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="60" cy="39" r="6" fill="#111111" />
          <path d="M59 47L55 66M55 66L45 83M55 66L67 83M58 52L46 60M58 52L72 58" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
          <line x1="36" y1="86" x2="84" y2="86" stroke="#111111" strokeWidth="3" strokeDasharray="7 5" />
        </>
      )}

      {code === 'slippery-wet' && (
        <>
          <polygon points="60,8 112,60 60,112 8,60" fill="#FACC15" stroke="#111111" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="60,14 106,60 60,106 14,60" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          <path d="M44 46L50 36H70L76 46H82V57H38V46H44Z" fill="#111111" />
          <rect x="42" y="57" width="8" height="6" rx="2" fill="#111111" />
          <rect x="70" y="57" width="8" height="6" rx="2" fill="#111111" />
          <path d="M44 68C38 74 52 78 46 86" stroke="#111111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M74 68C68 74 82 78 76 86" stroke="#111111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      )}

      {code === 'merge' && (
        <>
          <polygon points="60,8 112,60 60,112 8,60" fill="#FACC15" stroke="#111111" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="60,14 106,60 60,106 14,60" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          <path d="M52 86V42" stroke="#111111" strokeWidth="7" strokeLinecap="butt" />
          <polygon points="41,45 63,45 52,29" fill="#111111" />
          <path d="M76 80C76 66 64 62 55 56" stroke="#111111" strokeWidth="6" strokeLinecap="round" fill="none" />
        </>
      )}

      {code === 'curve-right' && (
        <>
          <polygon points="60,8 112,60 60,112 8,60" fill="#FACC15" stroke="#111111" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="60,14 106,60 60,106 14,60" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          <path d="M47 86V60C47 47 56 41 72 41" stroke="#111111" strokeWidth="8" fill="none" />
          <polygon points="69,30 69,52 86,41" fill="#111111" />
        </>
      )}

      {code === 'work-zone' && (
        <>
          <polygon points="60,8 112,60 60,112 8,60" fill="#EA580C" stroke="#111111" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="60,14 106,60 60,106 14,60" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          <text x="60" y="54" textAnchor="middle" fill="#111111" fontSize="13.5" fontWeight="800" fontFamily="sans-serif">
            ROAD
          </text>
          <text x="60" y="69" textAnchor="middle" fill="#111111" fontSize="13.5" fontWeight="800" fontFamily="sans-serif">
            WORK
          </text>
          <text x="60" y="84" textAnchor="middle" fill="#111111" fontSize="12" fontWeight="800" fontFamily="sans-serif">
            AHEAD
          </text>
        </>
      )}

      {code === 'no-passing-zone' && (
        <>
          <polygon points="10,20 110,60 10,100" fill="#FACC15" stroke="#111111" strokeWidth="3" strokeLinejoin="round" />
          <text x="41" y="53" textAnchor="middle" fill="#111111" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">
            NO
          </text>
          <text x="44" y="65" textAnchor="middle" fill="#111111" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">
            PASSING
          </text>
          <text x="41" y="77" textAnchor="middle" fill="#111111" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">
            ZONE
          </text>
        </>
      )}
    </svg>
  );
}
