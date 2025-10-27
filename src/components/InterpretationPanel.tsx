import React from 'react';
import { Brain, Activity, MessageCircle, Lightbulb } from 'lucide-react';
import type { AnalysisResult } from '../types';
import { PersonalityArchetype } from './PersonalityArchetype';

interface InterpretationPanelProps {
  result: AnalysisResult;
}

export function InterpretationPanel({ result }: InterpretationPanelProps) {
  return (
    <div className="space-y-6">
      <PersonalityArchetype matrix={result.matrix} />

      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Brain className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Interpretación Científica</h3>
            <p className="text-gray-700">{result.interpretation.scientific}</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Análisis Conductual</h3>
            <p className="text-gray-700">{result.interpretation.behavioral}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-2 bg-gray-50 rounded-lg">
            <MessageCircle className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Análisis de Contenido</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Palabras Positivas</p>
                <p className="text-2xl font-semibold text-green-600">
                  {result.interpretation.contentAnalysis.positiveWords}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Palabras Negativas</p>
                <p className="text-2xl font-semibold text-red-600">
                  {result.interpretation.contentAnalysis.negativeWords}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Tasa de Engagement</p>
                <p className="text-2xl font-semibold text-blue-600">
                  {result.interpretation.contentAnalysis.engagementRate}%
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Frecuencia de Posts</p>
                <p className="text-2xl font-semibold text-purple-600">
                  {result.interpretation.contentAnalysis.postFrequency}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-6">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-yellow-50 rounded-lg">
              <Lightbulb className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Recomendaciones</h4>
              <ul className="space-y-2">
                {result.interpretation.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}