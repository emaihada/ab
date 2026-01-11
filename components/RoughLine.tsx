import React from 'react';

interface RoughLineProps {
  width?: string;
  color?: string;
  className?: string;
}

export const RoughLine: React.FC<RoughLineProps> = ({ width = "100%", color = "#2d2d2d", className = "" }) => {
  return (
    <div className={`overflow-hidden h-4 ${className}`} style={{ width }}>
      <svg width="100%" height="100%" preserveAspectRatio="none">
        <path
          d="M0,8 Q50,2 100,8 T200,8 T300,8 T400,8 T500,8 T600,8 T700,8 T800,8"
          stroke={color}
          strokeWidth="2"
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="animate-[scribble_3s_infinite]"
        />
      </svg>
    </div>
  );
};