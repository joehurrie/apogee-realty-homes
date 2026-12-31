import type { SVGProps } from 'react';

export function HouseMarkIcon({ className = 'h-6 w-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M4 15.5L16 5.5L28 15.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 13V26.5H23.5V13"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="18.5" r="3" fill="#F5C400" />
    </svg>
  );
}

export function KeyHomeIcon({ className = 'h-7 w-7', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M5 14L16 5L27 14V26.5H5V14Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="2.75" stroke="#F5C400" strokeWidth="2" />
      <path
        d="M16 18.75V23M16 21.25H18.5"
        stroke="#F5C400"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BlueprintHouseIcon({
  className = 'h-7 w-7',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M4 15L14.5 6.5L25 15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 13V26H21.5V13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle
        cx="23.5"
        cy="20.5"
        r="5"
        fill="#FEF8DB"
        stroke="#F5C400"
        strokeWidth="1.75"
      />
      <path
        d="M23.5 18V23M21 20.5H26"
        stroke="#2b304e"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RooflineAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 84 14"
      fill="none"
      aria-hidden="true"
      className={`h-3.5 w-20 ${className}`}
    >
      <path
        d="M1 12L14 2L27 12H83"
        stroke="#F5C400"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Dimensional 3D architectural house mark breaking above the closing inspection banner */
export function House3DAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 112 96"
      fill="none"
      aria-hidden="true"
      className={`h-24 w-28 drop-shadow-[0_14px_20px_rgba(11,12,14,0.22)] ${className}`}
    >
      {/* Chimney */}
      <path
        d="M72 24L84 18V38L72 44V24Z"
        fill="#2b304e"
      />
      <path
        d="M64 20L76 14L84 18L72 24L64 20Z"
        fill="#30343B"
      />
      {/* Left front shaded facade */}
      <path
        d="M16 44L48 22L80 44V82L48 92L16 82V44Z"
        fill="#FFFFFF"
      />
      {/* Right isometric side facade */}
      <path
        d="M80 44L98 36V74L80 82V44Z"
        fill="#E6E8EC"
      />
      {/* Left front bright yellow roof plane */}
      <path
        d="M8 46L48 16L84 42L80 48L48 25L12 52L8 46Z"
        fill="#2b304e"
      />
      {/* Right extruded dark roof pitch for crisp 3D separation */}
      <path
        d="M48 16L68 8L104 34L84 42L48 16Z"
        fill="#2b304e"
      />
      {/* Architectural Door */}
      <path
        d="M42 62C42 59.8 43.8 58 46 58H50C52.2 58 54 59.8 54 62V89L42 86V62Z"
        fill="#2b304e"
      />
      {/* Gold glowing window panes */}
      <rect x="24" y="54" width="12" height="14" rx="2" fill="#F5C400" />
      <rect x="60" y="54" width="12" height="14" rx="2" fill="#F5C400" />
      <path d="M86 48L94 45V57L86 60V48Z" fill="#F5C400" />
    </svg>
  );
}

/** Architectural wireframe elevation & plan illustration for editorial About sections */
export function ArchitecturalWireframeSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 340"
      fill="none"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      {/* Subtle blueprint grid lines */}
      <path
        d="M24 60H456M24 140H456M24 220H456M24 300H456M100 20V320M220 20V320M340 20V320"
        stroke="#2b304e"
        strokeOpacity="0.06"
        strokeWidth="1"
      />
      {/* Offset yellow-gleam plan backdrop */}
      <rect
        x="248"
        y="46"
        width="184"
        height="136"
        rx="14"
        fill="#FEF8DB"
        stroke="#F5C400"
        strokeWidth="1.5"
      />
      {/* Architectural house elevation wireframe */}
      <path
        d="M64 252V148L178 66L292 148V252"
        stroke="#2b304e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M178 66L382 148V252"
        stroke="#2b304e"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="5 5"
      />
      {/* Floating yellow gable accent */}
      <path
        d="M46 154L178 56L310 154"
        stroke="#F5C400"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Courtyard & window geometry */}
      <rect x="96" y="168" width="52" height="52" rx="6" stroke="#2b304e" strokeWidth="1.5" />
      <path d="M122 168V220M96 194H148" stroke="#2b304e" strokeOpacity="0.35" strokeWidth="1.2" />
      <rect
        x="178"
        y="164"
        width="48"
        height="88"
        rx="4"
        fill="#FFFFFF"
        stroke="#2b304e"
        strokeWidth="1.75"
      />
      <circle cx="216" cy="208" r="3" fill="#F5C400" />
      {/* Secondary wing elevation */}
      <rect
        x="266"
        y="168"
        width="138"
        height="84"
        rx="8"
        fill="#FFFFFF"
        fillOpacity="0.88"
        stroke="#2b304e"
        strokeWidth="1.5"
      />
      <path
        d="M286 194H384M286 218H352"
        stroke="#2b304e"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Plot boundary and compass datum */}
      <path d="M40 252H440" stroke="#2b304e" strokeWidth="2" strokeLinecap="round" />
      <circle cx="384" cy="92" r="22" stroke="#F5C400" strokeWidth="1.5" fill="#FFFFFF" />
      <path d="M384 76V108M368 92H400" stroke="#2b304e" strokeWidth="1.2" />
      <circle cx="384" cy="92" r="4" fill="#F5C400" />
    </svg>
  );
}
