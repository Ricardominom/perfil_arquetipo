import React from 'react';
import { BarChart3, Brain, Users, MessageCircle, TrendingUp, AlertCircle } from 'lucide-react';
import type { AnalysisResult } from '../types';
import { EmotionalGrid } from './EmotionalGrid';
import { PerceptionChart } from './PerceptionChart';
import { ArchetypeCard } from './ArchetypeCard';

interface AnalysisResultsProps {
  result: AnalysisResult;
  onNewAnalysis: () => void;
}

export function AnalysisResults({ result, onNewAnalysis }: AnalysisResultsProps) {
  return (
    <div className="h-[calc(100vh-4rem)] p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-xl font-light text-gray-900 dark:text-white">Análisis Digital</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Actualizado hace 1 minuto</p>
        </div>
        <button
          onClick={onNewAnalysis}
          className="px-3 py-1.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          Nuevo Análisis
        </button>
      </div>

      {/* Main Grid */}
      <div className="h-[calc(100%-3rem)] grid grid-cols-12 gap-3">
        {/* Left Column */}
        <div className="col-span-8 grid grid-rows-6 gap-3">
          {/* Emotional Matrix */}
          <div className="row-span-4 bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <Brain className="w-4 h-4 text-gray-900 dark:text-white" />
                </div>
                <h3 className="font-medium text-gray-900 dark:text-white text-sm">Matriz Emocional</h3>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Confianza: {Math.round(result.confidence)}%
              </span>
            </div>
            <EmotionalGrid matrix={result.matrix} />
          </div>

          {/* Bottom Stats */}
          <div className="row-span-2 grid grid-cols-3 gap-3">
            {/* Engagement */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-gray-900 dark:text-white" />
                <h3 className="font-medium text-gray-900 dark:text-white text-sm">Engagement</h3>
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Tasa</p>
                  <p className="text-lg font-light text-gray-900 dark:text-white">
                    {result.interpretation.contentAnalysis.engagementRate.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Posts/día</p>
                  <p className="text-lg font-light text-gray-900 dark:text-white">
                    {parseFloat(result.interpretation.contentAnalysis.postFrequency).toFixed(1)}
                  </p>
                </div>
              </div>
            </div>

            {/* Sentiment */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <MessageCircle className="w-4 h-4 text-gray-900 dark:text-white" />
                <h3 className="font-medium text-gray-900 dark:text-white text-sm">Sentimiento</h3>
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Positivo</p>
                  <p className="text-lg font-light text-green-600 dark:text-green-400">
                    {result.interpretation.contentAnalysis.positiveWords}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Negativo</p>
                  <p className="text-lg font-light text-red-600 dark:text-red-400">
                    {result.interpretation.contentAnalysis.negativeWords}
                  </p>
                </div>
              </div>
            </div>

            {/* Scientific Analysis */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-4 h-4 text-gray-900 dark:text-white" />
                <h3 className="font-medium text-gray-900 dark:text-white text-sm">Análisis</h3>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-4">
                {result.interpretation.scientific}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-4 grid grid-rows-6 gap-3">
          {/* Archetype */}
          <div className="row-span-2 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-gray-900 dark:text-white" />
              <h3 className="font-medium text-gray-900 dark:text-white text-sm">Arquetipo</h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {result.archetype.name}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({result.archetype.coordinates.X.toFixed(1)}, {result.archetype.coordinates.Y.toFixed(1)})
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {result.archetype.description}
              </p>
            </div>
          </div>

          {/* Behavioral Analysis */}
          <div className="row-span-2 bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-gray-900 dark:text-white" />
              <h3 className="font-medium text-gray-900 dark:text-white text-sm">Comportamiento</h3>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              {result.interpretation.behavioral}
            </p>
          </div>

          {/* Recommendations */}
          <div className="row-span-2 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-gray-900 dark:text-white" />
              <h3 className="font-medium text-gray-900 dark:text-white text-sm">Recomendaciones</h3>
            </div>
            <div className="space-y-1">
              {result.interpretation.recommendations.map((rec, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-1"
                >
                  <span className="text-green-500 dark:text-green-400 text-xs">•</span>
                  <p className="text-xs text-gray-600 dark:text-gray-300">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}