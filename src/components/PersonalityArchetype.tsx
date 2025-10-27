import React from 'react';
import type { EmotionalMatrix } from '../types';

interface PersonalityArchetypeProps {
  matrix: EmotionalMatrix;
}

function getArchetype(activity: number, agrado: number): {
  mainType: string;
  subType: string;
  description: string;
} {
  // Convert our -3 to 3 scale to the image's -2 to 2 scale
  const knowledge = (activity * 2) / 3;
  const closeness = (agrado * 2) / 3;
  
  // Define regions for archetypes
  if (knowledge <= -1) {
    if (closeness >= 1) return {
      mainType: "Generoso",
      subType: "Filantrópico",
      description: "Individuo altamente empático y orientado al servicio social, con una marcada tendencia hacia la ayuda desinteresada y el apoyo comunitario."
    };
    if (closeness >= 0) return {
      mainType: "Mentor",
      subType: "Educativo",
      description: "Persona con fuerte vocación formativa y capacidad de guía, enfocada en el desarrollo y crecimiento de otros."
    };
    if (closeness >= -1) return {
      mainType: "Ejecutivo",
      subType: "Organizador",
      description: "Profesional metódico y estructurado, con habilidades para la gestión eficiente y la planificación estratégica."
    };
    return {
      mainType: "Líder",
      subType: "Carismático",
      description: "Figura influyente con capacidad natural de liderazgo y habilidad para movilizar grupos hacia objetivos comunes."
    };
  }
  
  if (knowledge <= 0) {
    if (closeness >= 1) return {
      mainType: "Impulsor",
      subType: "Revolucionario",
      description: "Agente de cambio con visión transformadora y capacidad para catalizar innovaciones sociales significativas."
    };
    if (closeness >= 0) return {
      mainType: "Transformador",
      subType: "Visionario",
      description: "Innovador con perspectiva holística y habilidad para implementar cambios sistémicos efectivos."
    };
    if (closeness >= -1) return {
      mainType: "Conciliador",
      subType: "Mediador",
      description: "Facilitador de diálogo con capacidad para armonizar diferentes perspectivas y resolver conflictos."
    };
    return {
      mainType: "Héroe",
      subType: "Inspirador",
      description: "Referente moral con alto sentido de justicia y compromiso con causas nobles."
    };
  }
  
  if (knowledge <= 1) {
    if (closeness >= 1) return {
      mainType: "Justiciero",
      subType: "Defensor",
      description: "Promotor activo de la equidad y la justicia social, con fuerte sentido ético y moral."
    };
    if (closeness >= 0) return {
      mainType: "Amigo",
      subType: "Empático",
      description: "Individuo con alta inteligencia emocional y capacidad para construir relaciones significativas."
    };
    if (closeness >= -1) return {
      mainType: "Protector",
      subType: "Tutelar",
      description: "Guardián comprometido con el bienestar y la seguridad de su comunidad o grupo."
    };
    return {
      mainType: "Estratega",
      subType: "Táctico",
      description: "Pensador analítico con capacidad para desarrollar estrategias efectivas y soluciones innovadoras."
    };
  }
  
  return {
    mainType: "Estratega",
    subType: "Planificador",
    description: "Profesional con visión sistémica y capacidad para diseñar e implementar estrategias complejas."
  };
}

export function PersonalityArchetype({ matrix }: PersonalityArchetypeProps) {
  const archetype = getArchetype(matrix.activity, matrix.agrado);
  
  return (
    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Perfil Arquetípico</h3>
      
      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-indigo-600">{archetype.mainType}</span>
            <span className="text-sm text-gray-500">/ {archetype.subType}</span>
          </div>
          <p className="mt-2 text-gray-700">{archetype.description}</p>
        </div>
        
        <div className="mt-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-2">Conclusión Técnico-Sociológica</h4>
          <div className="bg-white/50 rounded-lg p-4 space-y-2">
            <p className="text-gray-700">
              El análisis de patrones conductuales y de interacción social revela un perfil con 
              {matrix.activity > 0 ? " alta " : " moderada "} 
              capacidad de influencia y un enfoque 
              {matrix.agrado > 0 ? " marcadamente positivo " : " equilibrado "} 
              en sus relaciones interpersonales.
            </p>
            <p className="text-gray-700">
              Este arquetipo sugiere una orientación 
              {Math.abs(matrix.activity) > 2 ? " fuertemente " : " moderadamente "} 
              {matrix.activity > 0 ? "proactiva" : "reflexiva"} 
              en su aproximación a los desafíos, con una tendencia a 
              {matrix.agrado > 0 ? " construir consensos y fomentar la colaboración" : " mantener posiciones definidas y liderar desde el ejemplo"}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}