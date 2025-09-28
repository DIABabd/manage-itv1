'use client';

import React from 'react';

interface BodyDiagramProps {
  className?: string;
}

export default function BodyDiagram({ className = '' }: BodyDiagramProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative">
        <svg
          width="200"
          height="300"
          viewBox="0 0 200 300"
          className="drop-shadow-lg"
        >
          {/* Head */}
          <circle
            cx="100"
            cy="30"
            r="20"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-blue-100"
          />

          {/* Neck */}
          <rect
            x="95"
            y="50"
            width="10"
            height="15"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
          />

          {/* Torso */}
          <rect
            x="70"
            y="65"
            width="60"
            height="80"
            rx="8"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-blue-100"
          />

          {/* Arms */}
          <rect
            x="35"
            y="75"
            width="30"
            height="12"
            rx="6"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-green-100"
          />
          <rect
            x="135"
            y="75"
            width="30"
            height="12"
            rx="6"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-green-100"
          />

          {/* Forearms */}
          <rect
            x="25"
            y="95"
            width="30"
            height="10"
            rx="5"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-green-100"
          />
          <rect
            x="145"
            y="95"
            width="30"
            height="10"
            rx="5"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-green-100"
          />

          {/* Hands */}
          <circle
            cx="35"
            cy="110"
            r="8"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-green-100"
          />
          <circle
            cx="165"
            cy="110"
            r="8"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-green-100"
          />

          {/* Waist */}
          <rect
            x="75"
            y="145"
            width="50"
            height="30"
            rx="6"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-yellow-100"
          />

          {/* Thighs */}
          <rect
            x="80"
            y="175"
            width="18"
            height="50"
            rx="9"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-purple-100"
          />
          <rect
            x="102"
            y="175"
            width="18"
            height="50"
            rx="9"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-purple-100"
          />

          {/* Calves */}
          <rect
            x="82"
            y="225"
            width="14"
            height="40"
            rx="7"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-purple-100"
          />
          <rect
            x="104"
            y="225"
            width="14"
            height="40"
            rx="7"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-purple-100"
          />

          {/* Feet */}
          <ellipse
            cx="89"
            cy="275"
            rx="12"
            ry="8"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-purple-100"
          />
          <ellipse
            cx="111"
            cy="275"
            rx="12"
            ry="8"
            fill="#f3f4f6"
            stroke="#d1d5db"
            strokeWidth="2"
            className="transition-all duration-300 hover:fill-purple-100"
          />
        </svg>

        {/* Muscle group labels */}
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
          <span className="text-xs text-gray-500 font-medium">Body Overview</span>
        </div>
      </div>
    </div>
  );
}