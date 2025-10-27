import React from 'react';
import type { EmotionalMatrix } from '../types';

interface EmotionalGridProps {
  matrix: EmotionalMatrix;
  isDarkMode: boolean;
}

const emotions = [
  // Row 3 (y=2)
  { name: 'Cólera', x: -3, y: 2, color: 'bg-red-900' },
  { name: 'Odio', x: -2, y: 2, color: 'bg-red-800' },
  { name: 'Miedo', x: -1, y: 2, color: 'bg-red-700' },
  { name: 'Entusiasmo', x: 0, y: 2, color: 'bg-green-500' },
  { name: 'Amor', x: 1, y: 2, color: 'bg-green-600' },
  { name: 'Euforia', x: 2, y: 2, color: 'bg-green-700' },
  
  // Row 2 (y=1)
  { name: 'Repulsión', x: -3, y: 1, color: 'bg-red-800' },
  { name: 'Enojo', x: -2, y: 1, color: 'bg-red-700' },
  { name: 'Irritación', x: -1, y: 1, color: 'bg-red-600' },
  { name: 'Motivación', x: 0, y: 1, color: 'bg-green-400' },
  { name: 'Admiración', x: 1, y: 1, color: 'bg-green-500' },
  { name: 'Fascinación', x: 2, y: 1, color: 'bg-green-600' },
  
  // Row 1 (y=0)
  { name: 'Desprecio', x: -3, y: 0, color: 'bg-red-700' },
  { name: 'Impotencia', x: -2, y: 0, color: 'bg-red-600' },
  { name: 'Indignación', x: -1, y: 0, color: 'bg-red-500' },
  { name: 'Curiosidad', x: 0, y: 0, color: 'bg-green-300' },
  { name: 'Alegría', x: 1, y: 0, color: 'bg-green-400' },
  { name: 'Orgullo', x: 2, y: 0, color: 'bg-green-500' },
  
  // Row -1 (y=-1)
  { name: 'Vergüenza', x: -3, y: -1, color: 'bg-red-600' },
  { name: 'Desconfianza', x: -2, y: -1, color: 'bg-red-500' },
  { name: 'Vulnerabilidad', x: -1, y: -1, color: 'bg-red-400' },
  { name: 'Satisfacción', x: 0, y: -1, color: 'bg-green-200' },
  { name: 'Confianza', x: 1, y: -1, color: 'bg-green-300' },
  { name: 'Esperanza', x: 2, y: -1, color: 'bg-green-400' },
  
  // Row -2 (y=-2)
  { name: 'Pesimismo', x: -3, y: -2, color: 'bg-red-500' },
  { name: 'Desaprobación', x: -2, y: -2, color: 'bg-red-400' },
  { name: 'Incertidumbre', x: -1, y: -2, color: 'bg-red-300' },
  { name: 'Aceptación', x: 0, y: -2, color: 'bg-green-100' },
  { name: 'Gratitud', x: 1, y: -2, color: 'bg-green-200' },
  { name: 'Optimismo', x: 2, y: -2, color: 'bg-green-300' },
  
  // Row -3 (y=-3)
  { name: 'Depresión', x: -3, y: -3, color: 'bg-red-400' },
  { name: 'Decepción', x: -2, y: -3, color: 'bg-red-300' },
  { name: 'Indiferencia', x: -1, y: -3, color: 'bg-gray-400' },
  { name: 'Indiferencia', x: 0, y: -3, color: 'bg-gray-400' },
  { name: 'Seguridad', x: 1, y: -3, color: 'bg-green-100' },
  { name: 'Tranquilidad', x: 2, y: -3, color: 'bg-green-200' },
];

export function EmotionalGrid({ matrix, isDarkMode }: EmotionalGridProps) {
  const dotX = ((matrix.activity + 3) / 6) * 100;
  const dotY = ((-matrix.agrado + 3) / 6) * 100;

  return (
    <div className="w-full aspect-square relative">
      <div className="grid grid-cols-6 grid-rows-6 w-full h-full border border-gray-300">
        {emotions.map((emotion, index) => {
          const colStart = emotion.x + 4;
          const rowStart = -emotion.y + 4;
          
          return (
            <div
              key={`${emotion.name}-${index}`}
              className={`${emotion.color} relative flex items-center justify-center border border-gray-200/20 transition-opacity duration-300 ${isDarkMode ? 'opacity-80' : 'opacity-60'}`}
              style={{
                gridColumn: colStart,
                gridRow: rowStart,
              }}
            >
              <span className={`text-white text-[0.55rem] font-medium text-center leading-none ${isDarkMode ? '' : 'text-opacity-90'}`}>
                {emotion.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Axes labels */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-xs font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        Alta actividad (+)
      </div>
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 text-xs font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        Baja actividad (-)
      </div>
      <div className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 text-xs font-medium vertical-text ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        Desagrado (-)
      </div>
      <div className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 text-xs font-medium vertical-text ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        Agrado (+)
      </div>

      {/* Current position indicator */}
      <div
        className="absolute w-3 h-3 bg-blue-500 rounded-full shadow-lg border-2 border-white transform -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-300"
        style={{
          left: `${dotX}%`,
          top: `${dotY}%`,
        }}
      >
        <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white text-[0.6rem] py-0.5 px-1.5 rounded whitespace-nowrap">
          ({matrix.activity.toFixed(1)}, {matrix.agrado.toFixed(1)})
        </div>
      </div>
    </div>
  );
}