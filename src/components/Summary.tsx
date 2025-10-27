import React from 'react';
import { PlusCircle, MinusCircle, ChevronRight } from 'lucide-react';

interface SummaryProps {
  isDarkMode: boolean;
}

export function Summary({ isDarkMode }: SummaryProps) {
  const factoresAFavor = [
    {
      title: 'Productividad y capacidad',
      description: 'Destacado por su constante trayectoria política que simpatizantes reconocían, basada en su capacidad como defensor de la mejora en las condiciones de la ciudadanía en general, especialmente en materia de infraestructura.'
    },
    {
      title: 'Experiencia Política',
      description: 'Se proyectaba como uno de los perfiles políticos más influyentes en el país, gracias a su amplia experiencia en cargos previos. Esta trayectoria se sumaba además con figuras claves como Morales y Sheinbaum reforzaba su posición como una figura de gran influencia dentro de Morena.'
    },
    {
      title: 'Vocero del cambio',
      description: 'Mostraban su compromiso y representatividad como vocero en favor de la historia y procesos de cambio, participación en múltiples foros para convencer a la sociedad general confianza plena en el partido hacia el futuro.'
    }
  ];

  const factoresEnContra = [
    {
      title: 'Presencia limitada en Morena',
      description: 'Morenistas, militantes y la audiencia general identificaban que su perfil cuna trayectoria no era la que el partido había buscado por lo cual estaba siendo observado. Se manifestaba "hartazgo" por su oportunismo político.'
    },
    {
      title: 'Historial de composición',
      description: 'Al momento de la elección, la percepción sobre el siempre se percibió bajo las acciones de contraste, donde se manifestaba que no había realizado acciones políticas a su favor.'
    },
    {
      title: 'Nulos resultados',
      description: 'La comunidad conoce su funcionario económico en todas sus gestiones anteriores, lo acusaban que lo dejó sin oportunidad por estar atento a su futuro cargo político que en términos de derecho las tareas que le correspondían en su momento.'
    }
  ];

  return (
    <div className="h-[calc(100vh-4rem)] p-3">
      <div className="h-full grid grid-cols-12 gap-3">
        {/* Left Column - Title and Content */}
        <div className="col-span-9 grid grid-rows-[auto_1fr] gap-3">
          {/* Header */}
          <div className="flex items-start justify-between">
            {/* Title and Description */}
            <div className="flex-1">
              <h1 className={`text-2xl font-semibold tracking-tight mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Análisis de Perfil Político
              </h1>
              <p className={`text-base leading-relaxed max-w-2xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Evaluación integral basada en percepción digital y análisis de comportamiento político, enfocada en la interpretación de datos y tendencias sociales.
              </p>
            </div>

            {/* Photo and Position - Now on the right */}
            <div className="relative flex-shrink-0 ml-8">
              <div className={`w-24 h-24 rounded-2xl overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-xl p-0.5`}>
                <div className="w-full h-full rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1566753323558-f4e0952af115?q=80&w=200&h=200&auto=format&fit=crop"
                    alt="Fernando Castro"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center w-max">
                <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} px-4 py-1.5 rounded-full shadow-lg mb-1.5`}>
                  Fernando Castro
                </div>
                <div className={`flex items-center gap-2 ${isDarkMode ? 'bg-blue-900/50' : 'bg-blue-50'} px-4 py-1.5 rounded-full shadow-sm`}>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-blue-100' : 'text-blue-900'}`}>
                    Candidato a Gobernador
                  </span>
                  <img 
                    src="https://flagcdn.com/bo.svg" 
                    alt="Bandera de Bolivia" 
                    className="w-5 h-4 rounded-sm shadow-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Factors Grid */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            {/* Factores a Favor */}
            <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-5 shadow-lg`}>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-xl bg-emerald-500/10">
                  <PlusCircle className="w-5 h-5 text-emerald-500" />
                </div>
                <h2 className={`text-base font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Factores a favor
                </h2>
              </div>
              <div className="space-y-3">
                {factoresAFavor.map((factor, index) => (
                  <div 
                    key={index}
                    className={`${isDarkMode ? 'bg-gray-900/50' : 'bg-gray-50'} rounded-xl p-4`}
                  >
                    <h3 className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {factor.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {factor.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Factores en Contra */}
            <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-5 shadow-lg`}>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-xl bg-red-500/10">
                  <MinusCircle className="w-5 h-5 text-red-500" />
                </div>
                <h2 className={`text-base font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Factores en contra
                </h2>
              </div>
              <div className="space-y-3">
                {factoresEnContra.map((factor, index) => (
                  <div 
                    key={index}
                    className={`${isDarkMode ? 'bg-gray-900/50' : 'bg-gray-50'} rounded-xl p-4`}
                  >
                    <h3 className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {factor.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {factor.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Archetype and Perception */}
        <div className="col-span-3 grid grid-rows-[1fr_auto] gap-3">
          {/* Figura Arquetípica */}
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-5 shadow-lg`}>
            <div className="text-center mb-4">
              <h2 className={`text-base font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Figura Arquetípica
              </h2>
              <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mt-2`}>
                La población digital de Baja California busca en su próximo Gobernador la figura arquetípica de un
              </p>
            </div>
            <div className="relative aspect-square">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full relative">
                  {/* Circular progress background */}
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      className={`${isDarkMode ? 'text-gray-700' : 'text-gray-100'}`}
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="transparent"
                      r="45"
                      cx="50"
                      cy="50"
                    />
                    <circle
                      className={`${isDarkMode ? 'text-blue-400' : 'text-blue-500'} transition-all duration-1000 ease-in-out`}
                      strokeWidth="4"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r="45"
                      cx="50"
                      cy="50"
                      strokeDasharray="283"
                      strokeDashoffset="70"
                    />
                  </svg>
                  {/* Center content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Impulsor /
                      </h3>
                      <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Justiciero
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Análisis de Percepción */}
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-5 shadow-lg`}>
            <h2 className={`text-base font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Análisis de Percepción
            </h2>
            <div className="space-y-4">
              {/* Positivo */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10">
                    <ChevronRight className="w-4 h-4 text-emerald-500" />
                  </div>
                  <span className="text-sm font-medium text-emerald-500">Aspectos Positivos</span>
                </div>
                <ul className="space-y-2">
                  <li className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} flex items-start gap-1.5`}>
                    <span className="text-emerald-500 mt-1">•</span>
                    La población digital de Baja California espera de su futuro gobernador un proyecto político para transformar el bienestar económico de las familias con resultados inmediatos.
                  </li>
                  <li className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} flex items-start gap-1.5`}>
                    <span className="text-emerald-500 mt-1">•</span>
                    Anhelan que lidere las instituciones de gobierno con firmeza, que elimine la corrupción, que agilice los trámites burocráticos y los procesos de inversión.
                  </li>
                </ul>
              </div>

              {/* Negativo */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-lg bg-red-500/10">
                    <ChevronRight className="w-4 h-4 text-red-500" />
                  </div>
                  <span className="text-sm font-medium text-red-500">Aspectos Negativos</span>
                </div>
                <ul className="space-y-2">
                  <li className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} flex items-start gap-1.5`}>
                    <span className="text-red-500 mt-1">•</span>
                    Les enoja que fuera un perfil que se benefició del dinero del gobierno y que busque recaudar ingresos de forma ilegal o engañosa.
                  </li>
                  <li className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} flex items-start gap-1.5`}>
                    <span className="text-red-500 mt-1">•</span>
                    Les indignaría un funcionario desinteresado en resolver los problemas urgentes de los sectores más vulnerables.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}