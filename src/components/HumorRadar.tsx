import React from 'react';
import { HumorMatrix } from '../types';

interface HumorRadarProps {
  matrix: HumorMatrix;
}

export function HumorRadar({ matrix }: HumorRadarProps) {
  const maxValue = Math.max(...Object.values(matrix));
  const scale = (value: number) => (value / maxValue) * 100;

  return (
    <div className="relative w-full max-w-md aspect-square">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full"></div>
      
      {/* Radar Lines */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[1px] h-full bg-gray-200 transform rotate-0"></div>
        <div className="w-[1px] h-full bg-gray-200 transform rotate-45 absolute"></div>
        <div className="w-[1px] h-full bg-gray-200 transform rotate-90 absolute"></div>
        <div className="w-[1px] h-full bg-gray-200 transform rotate-135 absolute"></div>
      </div>

      {/* Data Points */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          <div 
            className="absolute top-0 left-1/2 w-4 h-4 bg-purple-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-lg"
            style={{ top: `${50 - scale(matrix.sarcasm)/2}%` }}
          />
          <div 
            className="absolute top-1/2 right-0 w-4 h-4 bg-blue-500 rounded-full transform translate-y-1/2 translate-x-1/2 shadow-lg"
            style={{ right: `${50 - scale(matrix.wordplay)/2}%` }}
          />
          <div 
            className="absolute bottom-0 left-1/2 w-4 h-4 bg-green-500 rounded-full transform -translate-x-1/2 translate-y-1/2 shadow-lg"
            style={{ bottom: `${50 - scale(matrix.memeReference)/2}%` }}
          />
          <div 
            className="absolute top-1/2 left-0 w-4 h-4 bg-red-500 rounded-full transform -translate-y-1/2 -translate-x-1/2 shadow-lg"
            style={{ left: `${50 - scale(matrix.situational)/2}%` }}
          />
        </div>
      </div>

      {/* Labels */}
      <div className="absolute inset-0">
        <span className="absolute top-4 left-1/2 transform -translate-x-1/2 text-sm font-medium">Sarcasm</span>
        <span className="absolute right-4 top-1/2 transform translate-y-1/2 text-sm font-medium">Wordplay</span>
        <span className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-sm font-medium">Meme Reference</span>
        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sm font-medium">Situational</span>
      </div>
    </div>
  );
}