import React from 'react';

interface RoadSignSvgProps {
  readonly code: string;
  readonly size?: number;
  readonly label?: string;
}

export const SUPPORTED_SIGN_CODES: ReadonlySet<string> = new Set([
  'stop',
  'yield',
  'do-not-enter',
  'wrong-way',
  'one-way',
  'no-u-turn',
  'no-left-turn',
  'speed-limit',
  'school-zone',
  'railroad-advance',
  'railroad-crossbuck',
  'pedestrian-crossing',
  'slippery-wet',
  'merge',
  'curve-right',
  'work-zone',
  'no-passing-zone',
  'no-right-turn',
  'no-turn-on-red',
  'keep-right',
  'do-not-pass',
  'two-way-left-turn',
  'no-parking',
  'accessible-parking',
  'hov-lane',
  'stop-ahead',
  'yield-ahead',
  'signal-ahead',
  'divided-highway-begins',
  'divided-highway-ends',
  'two-way-traffic',
  'lane-ends',
  'winding-road',
  'roundabout-ahead',
  'crossroad',
  't-intersection',
  'steep-hill',
  'deer-crossing',
  'low-clearance',
  'bicycle-crossing',
  'flagger-ahead',
  'detour',
  'interstate-shield',
  'hospital-service',
  'recreation-park',
]);

function YellowDiamondFrame({ fill = '#FACC15' }: { readonly fill?: string }) {
  return (
    <>
      <polygon points="60,8 112,60 60,112 8,60" fill={fill} stroke="#111111" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="60,14 106,60 60,106 14,60" fill="none" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
    </>
  );
}

function WhiteVerticalRegFrame() {
  return (
    <>
      <rect x="18" y="8" width="84" height="104" rx="8" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
      <rect x="23" y="13" width="74" height="94" rx="5" fill="none" stroke="#111111" strokeWidth="2" />
    </>
  );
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
      {/* ==================== ORIGINAL 17 SIGNS ==================== */}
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
          <WhiteVerticalRegFrame />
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
          <YellowDiamondFrame fill="#DDF000" />
          <circle cx="60" cy="39" r="6" fill="#111111" />
          <path d="M59 47L55 66M55 66L45 83M55 66L67 83M58 52L46 60M58 52L72 58" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
          <line x1="36" y1="86" x2="84" y2="86" stroke="#111111" strokeWidth="3" strokeDasharray="7 5" />
        </>
      )}

      {code === 'slippery-wet' && (
        <>
          <YellowDiamondFrame />
          <path d="M44 46L50 36H70L76 46H82V57H38V46H44Z" fill="#111111" />
          <rect x="42" y="57" width="8" height="6" rx="2" fill="#111111" />
          <rect x="70" y="57" width="8" height="6" rx="2" fill="#111111" />
          <path d="M44 68C38 74 52 78 46 86" stroke="#111111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M74 68C68 74 82 78 76 86" stroke="#111111" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      )}

      {code === 'merge' && (
        <>
          <YellowDiamondFrame />
          <path d="M52 86V42" stroke="#111111" strokeWidth="7" strokeLinecap="butt" />
          <polygon points="41,45 63,45 52,29" fill="#111111" />
          <path d="M76 80C76 66 64 62 55 56" stroke="#111111" strokeWidth="6" strokeLinecap="round" fill="none" />
        </>
      )}

      {code === 'curve-right' && (
        <>
          <YellowDiamondFrame />
          <path d="M47 86V60C47 47 56 41 72 41" stroke="#111111" strokeWidth="8" fill="none" />
          <polygon points="69,30 69,52 86,41" fill="#111111" />
        </>
      )}

      {code === 'work-zone' && (
        <>
          <YellowDiamondFrame fill="#EA580C" />
          <text x="60" y="50" textAnchor="middle" fill="#111111" fontSize="13.5" fontWeight="800" fontFamily="sans-serif">
            ROAD
          </text>
          <text x="60" y="65" textAnchor="middle" fill="#111111" fontSize="13.5" fontWeight="800" fontFamily="sans-serif">
            WORK
          </text>
          <text x="60" y="79" textAnchor="middle" fill="#111111" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">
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

      {/* ==================== 28 NEW OFFICIAL MUTCD SIGNS ==================== */}

      {/* Regulatory (8 new) */}
      {code === 'no-right-turn' && (
        <>
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#14221E" strokeWidth="2.5" />
          <path d="M48 86V56C48 50 53 47 59 47H74" stroke="#111111" strokeWidth="9" fill="none" />
          <polygon points="71,35 71,59 89,47" fill="#111111" />
          <circle cx="60" cy="60" r="38" stroke="#C8102E" strokeWidth="9" fill="none" />
          <line x1="33" y1="33" x2="87" y2="87" stroke="#C8102E" strokeWidth="9" />
        </>
      )}

      {code === 'no-turn-on-red' && (
        <>
          <WhiteVerticalRegFrame />
          <text x="60" y="37" textAnchor="middle" fill="#111111" fontSize="18" fontWeight="900" fontFamily="sans-serif">
            NO
          </text>
          <text x="60" y="57" textAnchor="middle" fill="#111111" fontSize="17" fontWeight="800" fontFamily="sans-serif">
            TURN
          </text>
          <text x="60" y="76" textAnchor="middle" fill="#111111" fontSize="15.5" fontWeight="800" fontFamily="sans-serif">
            ON
          </text>
          <text x="60" y="96" textAnchor="middle" fill="#111111" fontSize="18" fontWeight="900" fontFamily="sans-serif">
            RED
          </text>
        </>
      )}

      {code === 'keep-right' && (
        <>
          <WhiteVerticalRegFrame />
          {/* Median obstacle on left-bottom */}
          <path d="M35 96V74C35 64 47 64 47 74V96Z" fill="#111111" />
          {/* Curved arrow steering right around median */}
          <path d="M58 96V72C58 58 76 58 76 42V36" stroke="#111111" strokeWidth="8.5" fill="none" />
          <polygon points="64,39 88,39 76,22" fill="#111111" />
        </>
      )}

      {code === 'do-not-pass' && (
        <>
          <WhiteVerticalRegFrame />
          <text x="60" y="42" textAnchor="middle" fill="#111111" fontSize="19" fontWeight="900" fontFamily="sans-serif">
            DO
          </text>
          <text x="60" y="67" textAnchor="middle" fill="#111111" fontSize="19" fontWeight="900" fontFamily="sans-serif">
            NOT
          </text>
          <text x="60" y="92" textAnchor="middle" fill="#111111" fontSize="19" fontWeight="900" fontFamily="sans-serif">
            PASS
          </text>
        </>
      )}

      {code === 'two-way-left-turn' && (
        <>
          <WhiteVerticalRegFrame />
          {/* Upper opposing curved left-turn arrow (pointing down-right) */}
          <path d="M46 25V40C46 47 51 50 58 50H67" stroke="#111111" strokeWidth="6" fill="none" />
          <polygon points="65,42 65,58 79,50" fill="#111111" />
          {/* Lower curved left-turn arrow (pointing up-left) */}
          <path d="M74 82V69C74 62 69 59 62 59H53" stroke="#111111" strokeWidth="6" fill="none" />
          <polygon points="55,51 55,67 41,59" fill="#111111" />
          <text x="60" y="100" textAnchor="middle" fill="#111111" fontSize="12.5" fontWeight="900" fontFamily="sans-serif">
            ONLY
          </text>
        </>
      )}

      {code === 'no-parking' && (
        <>
          <rect x="10" y="10" width="100" height="100" rx="8" fill="#FFFFFF" stroke="#14221E" strokeWidth="2.5" />
          <text x="60" y="79" textAnchor="middle" fill="#111111" fontSize="56" fontWeight="900" fontFamily="sans-serif">
            P
          </text>
          <circle cx="60" cy="60" r="38" stroke="#C8102E" strokeWidth="9" fill="none" />
          <line x1="33" y1="33" x2="87" y2="87" stroke="#C8102E" strokeWidth="9" />
        </>
      )}

      {code === 'accessible-parking' && (
        <>
          <rect x="18" y="8" width="84" height="104" rx="8" fill="#FFFFFF" stroke="#15803D" strokeWidth="3" />
          <rect x="23" y="13" width="74" height="94" rx="5" fill="none" stroke="#15803D" strokeWidth="1.8" />
          <text x="60" y="29" textAnchor="middle" fill="#15803D" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            RESERVED
          </text>
          <text x="60" y="41" textAnchor="middle" fill="#15803D" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            PARKING
          </text>
          <rect x="34" y="48" width="52" height="50" rx="6" fill="#0055A5" />
          {/* Clean International Symbol of Accessibility */}
          <circle cx="57" cy="59" r="4.2" fill="#FFFFFF" />
          <path d="M57 65V76H69L73 86" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M57 70H66" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M53 72A11 11 0 1 0 66 86" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      )}

      {code === 'hov-lane' && (
        <>
          <WhiteVerticalRegFrame />
          <rect x="23" y="13" width="74" height="36" rx="3" fill="#111111" />
          <polygon points="60,18 71,31 60,44 49,31" fill="none" stroke="#FFFFFF" strokeWidth="3.2" />
          <text x="60" y="71" textAnchor="middle" fill="#111111" fontSize="16" fontWeight="900" fontFamily="sans-serif">
            HOV 2+
          </text>
          <text x="60" y="93" textAnchor="middle" fill="#111111" fontSize="16" fontWeight="900" fontFamily="sans-serif">
            ONLY
          </text>
        </>
      )}

      {/* Warning Diamonds (12 new) */}
      {code === 'stop-ahead' && (
        <>
          <YellowDiamondFrame />
          <polygon points="52,48 68,48 77,57 77,73 68,82 52,82 43,73 43,57" fill="#C8102E" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="51,42 69,42 60,26" fill="#111111" />
        </>
      )}

      {code === 'yield-ahead' && (
        <>
          <YellowDiamondFrame />
          <polygon points="41,51 79,51 60,84" fill="#C8102E" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="50,57 70,57 60,74" fill="#FFFFFF" />
          <polygon points="51,42 69,42 60,26" fill="#111111" />
        </>
      )}

      {code === 'signal-ahead' && (
        <>
          <YellowDiamondFrame />
          <rect x="46" y="31" width="28" height="58" rx="6" fill="#111111" />
          <circle cx="60" cy="43" r="6.5" fill="#DC2626" />
          <circle cx="60" cy="60" r="6.5" fill="#FACC15" />
          <circle cx="60" cy="77" r="6.5" fill="#16A34A" />
        </>
      )}

      {code === 'divided-highway-begins' && (
        <>
          <YellowDiamondFrame />
          {/* Bottom median nose */}
          <path d="M52 88V68C52 60 68 60 68 68V88Z" fill="#111111" />
          {/* Left downward / right upward split lines */}
          <path d="M43 34V54L36 65V86" stroke="#111111" strokeWidth="6" fill="none" />
          <path d="M77 34V54L84 65V86" stroke="#111111" strokeWidth="6" fill="none" />
          <polygon points="35,38 51,38 43,26" fill="#111111" />
          <polygon points="69,38 85,38 77,26" fill="#111111" />
        </>
      )}

      {code === 'divided-highway-ends' && (
        <>
          <YellowDiamondFrame />
          {/* Top median nose */}
          <path d="M52 32V52C52 60 68 60 68 52V32Z" fill="#111111" />
          <path d="M36 34V55L43 66V86" stroke="#111111" strokeWidth="6" fill="none" />
          <path d="M84 34V55L77 66V86" stroke="#111111" strokeWidth="6" fill="none" />
          <polygon points="35,82 51,82 43,94" fill="#111111" />
          <polygon points="69,82 85,82 77,94" fill="#111111" />
        </>
      )}

      {code === 'two-way-traffic' && (
        <>
          <YellowDiamondFrame />
          {/* Left arrow pointing DOWN */}
          <path d="M46 36V76" stroke="#111111" strokeWidth="7" />
          <polygon points="36,73 56,73 46,89" fill="#111111" />
          {/* Right arrow pointing UP */}
          <path d="M74 84V44" stroke="#111111" strokeWidth="7" />
          <polygon points="64,47 84,47 74,31" fill="#111111" />
        </>
      )}

      {code === 'lane-ends' && (
        <>
          <YellowDiamondFrame />
          {/* Straight left edge */}
          <line x1="45" y1="30" x2="45" y2="90" stroke="#111111" strokeWidth="7" />
          {/* Dashed center divider */}
          <line x1="60" y1="54" x2="60" y2="88" stroke="#111111" strokeWidth="3.5" strokeDasharray="8 6" />
          {/* Tapering right edge */}
          <path d="M76 90V66L65 50V30" stroke="#111111" strokeWidth="7" fill="none" strokeLinejoin="round" />
        </>
      )}

      {code === 'winding-road' && (
        <>
          <YellowDiamondFrame />
          <path
            d="M52 88C52 78 68 78 68 68C68 58 50 58 50 48C50 41 58 38 64 36"
            stroke="#111111"
            strokeWidth="7.5"
            strokeLinecap="round"
            fill="none"
          />
          <polygon points="56,28 76,34 62,46" fill="#111111" />
        </>
      )}

      {code === 'roundabout-ahead' && (
        <>
          <YellowDiamondFrame />
          {/* 3 counter-clockwise curved circle arrows */}
          <path d="M74 44A20 20 0 0 0 42 52" stroke="#111111" strokeWidth="6" strokeLinecap="round" fill="none" />
          <polygon points="36,48 49,54 40,61" fill="#111111" />
          <path d="M45 73A20 20 0 0 0 76 72" stroke="#111111" strokeWidth="6" strokeLinecap="round" fill="none" />
          <polygon points="70,79 75,65 83,75" fill="#111111" />
          <path d="M80 58A20 20 0 0 0 74 44" stroke="#111111" strokeWidth="6" strokeLinecap="round" fill="none" />
          <polygon points="73,37 83,46 70,48" fill="#111111" />
        </>
      )}

      {code === 'crossroad' && (
        <>
          <YellowDiamondFrame />
          <line x1="60" y1="30" x2="60" y2="90" stroke="#111111" strokeWidth="11" />
          <line x1="30" y1="60" x2="90" y2="60" stroke="#111111" strokeWidth="11" />
        </>
      )}

      {code === 't-intersection' && (
        <>
          <YellowDiamondFrame />
          <line x1="32" y1="45" x2="88" y2="45" stroke="#111111" strokeWidth="11" />
          <line x1="60" y1="45" x2="60" y2="88" stroke="#111111" strokeWidth="11" />
        </>
      )}

      {code === 'steep-hill' && (
        <>
          <YellowDiamondFrame />
          {/* Steep descending road wedge */}
          <polygon points="34,76 88,76 34,54" fill="#111111" />
          {/* Tilted truck descending slope */}
          <g transform="translate(46, 36) rotate(22)">
            <rect x="0" y="2" width="22" height="14" rx="2" fill="#111111" />
            <path d="M24 6H31L34 11V16H24V6Z" fill="#111111" />
            <circle cx="6" cy="18" r="3" fill="#111111" />
            <circle cx="17" cy="18" r="3" fill="#111111" />
            <circle cx="29" cy="18" r="3" fill="#111111" />
          </g>
        </>
      )}

      {code === 'deer-crossing' && (
        <>
          <YellowDiamondFrame />
          {/* Clean silhouette of leaping deer */}
          <path
            d="M42 64C48 56 62 54 70 50L75 40L81 36M75 40L72 34M76 42L82 43L79 47L73 53C74 59 77 65 83 71M68 58L71 75M52 62L46 78M46 61L37 72"
            stroke="#111111"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <ellipse cx="58" cy="59" rx="13" ry="6.5" transform="rotate(-14 58 59)" fill="#111111" />
        </>
      )}

      {code === 'low-clearance' && (
        <>
          <YellowDiamondFrame />
          <polygon points="51,28 69,28 60,41" fill="#111111" />
          <text x="60" y="66" textAnchor="middle" fill="#111111" fontSize="18" fontWeight="900" fontFamily="sans-serif">
            12&apos;-6&quot;
          </text>
          <polygon points="51,92 69,92 60,79" fill="#111111" />
        </>
      )}

      {/* School / Bike (1 new) */}
      {code === 'bicycle-crossing' && (
        <>
          <YellowDiamondFrame fill="#DDF000" />
          <circle cx="44" cy="69" r="10.5" stroke="#111111" strokeWidth="3.8" fill="none" />
          <circle cx="76" cy="69" r="10.5" stroke="#111111" strokeWidth="3.8" fill="none" />
          <path d="M44 69L56 54H70L76 69M56 54L60 69H44M68 48H74" stroke="#111111" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      )}

      {/* Work Zone (2 new) */}
      {code === 'flagger-ahead' && (
        <>
          <YellowDiamondFrame fill="#EA580C" />
          <circle cx="62" cy="40" r="5.5" fill="#111111" />
          <path d="M62 47V70M62 70L54 88M62 70L70 88M62 53L46 53M62 53L76 62" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
          {/* Flag held to left */}
          <line x1="46" y1="36" x2="46" y2="62" stroke="#111111" strokeWidth="3" />
          <rect x="33" y="36" width="13" height="11" fill="#111111" />
        </>
      )}

      {code === 'detour' && (
        <>
          <rect x="6" y="30" width="108" height="60" rx="8" fill="#EA580C" stroke="#111111" strokeWidth="3" />
          <rect x="11" y="35" width="98" height="50" rx="5" fill="none" stroke="#111111" strokeWidth="2" />
          <text x="53" y="64" textAnchor="middle" fill="#111111" fontSize="15.5" fontWeight="900" fontFamily="sans-serif">
            DETOUR
          </text>
          <path d="M28 75H80" stroke="#111111" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="78,68 78,82 94,75" fill="#111111" />
        </>
      )}

      {/* Guide, Services & Recreation (3 new) */}
      {code === 'interstate-shield' && (
        <>
          {/* Classic U.S. Interstate Shield silhouette */}
          <path
            d="M18 18C34 24 46 22 60 16C74 22 86 24 102 18C106 58 96 90 60 108C24 90 14 58 18 18Z"
            fill="#004C97"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          {/* Red top crown */}
          <path
            d="M19 20C34 25 46 23 60 18C74 23 86 25 101 20L99 38H21L19 20Z"
            fill="#C8102E"
          />
          <line x1="21" y1="38" x2="99" y2="38" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="60" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.5">
            INTERSTATE
          </text>
          <text x="60" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="38" fontWeight="900" fontFamily="sans-serif">
            95
          </text>
        </>
      )}

      {code === 'hospital-service' && (
        <>
          <rect x="10" y="10" width="100" height="100" rx="10" fill="#0055A5" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="15" y="15" width="90" height="90" rx="6" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="60" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="62" fontWeight="900" fontFamily="sans-serif">
            H
          </text>
        </>
      )}

      {code === 'recreation-park' && (
        <>
          <rect x="6" y="28" width="108" height="64" rx="8" fill="#6B3F22" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="11" y="33" width="98" height="54" rx="5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          {/* White pine tree & tent symbol */}
          <polygon points="31,42 22,58 40,58" fill="#FFFFFF" />
          <polygon points="31,51 20,68 42,68" fill="#FFFFFF" />
          <rect x="29" y="68" width="4" height="8" fill="#FFFFFF" />
          <text x="74" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily="sans-serif">
            STATE
          </text>
          <text x="74" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily="sans-serif">
            PARK
          </text>
        </>
      )}
    </svg>
  );
}
