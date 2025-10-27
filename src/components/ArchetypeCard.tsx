import React from 'react';
import { User, Brain, Sparkles } from 'lucide-react';
import type { ArchetypeResult } from '../types';

interface ArchetypeCardProps {
  archetype: ArchetypeResult;
}

export function ArchetypeCard({ archetype }: ArchetypeCardProps) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 shadow-lg">
      <div className="flex items-start gap-4">
        <div className="p-2 bg-white rounded-lg shadow-sm">
          <User className="w-6 h-6 text-gray-900" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-semibold text-gray-900">{archetype.name}</h3>
            <div className="flex items-center gap-1 bg-gray-900/5 px-2 py-1 rounded-full">
              <Brain className="w-4 h-4 text-gray-700" />
              <span className="text-xs font-medium text-gray-700">
                ({archetype.coordinates.X.toFixed(2)}, {archetype.coordinates.Y.toFixed(2)})
              </span>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-start gap-2">
              <Sparkles className="w-5 h-5 text-gray-400 mt-0.5" />
              <p className="text-gray-700">{archetype.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}