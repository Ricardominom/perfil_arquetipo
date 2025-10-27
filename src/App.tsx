import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  LogOut, 
  Sun, 
  Moon,
  LayoutDashboard,
  Users,
  FileText
} from 'lucide-react';
import { EmotionalGrid } from './components/EmotionalGrid';
import { LoginForm } from './components/LoginForm';
import { LoadingScreen } from './components/LoadingScreen';
import { SocialMediaForm } from './components/SocialMediaForm';
import { AnalysisResults } from './components/AnalysisResults';
import { Dashboard } from './components/Dashboard';
import { Summary } from './components/Summary';
import type { AnalysisResult, User, SocialMediaUrls } from './types';
import { scrapeProfiles } from './services/apifyService';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentSection, setCurrentSection] = useState<'analysis' | 'dashboard' | 'summary'>('analysis');
  const [socialUrls, setSocialUrls] = useState<SocialMediaUrls>({});
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [platformStatus, setPlatformStatus] = useState<{
    platform: string;
    status: 'pending' | 'loading' | 'success' | 'error';
    message?: string;
  }[]>([]);

  const [apiResponses, setApiResponses] = useState<{
    socialMedia: boolean;
    perception: boolean;
    archetype: boolean;
  }>({
    socialMedia: false,
    perception: false,
    archetype: false
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLogin = async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    setUser({ email, name: email.split('@')[0] });
  };

  const handleLogout = () => {
    setUser(null);
    setResult(null);
    setSocialUrls({});
    setShowResults(false);
  };

  const analyzeProfiles = async () => {
    setAnalyzing(true);
    setPlatformStatus([]);
    setApiResponses({
      socialMedia: false,
      perception: false,
      archetype: false
    });
    
    try {
      const validUrls = Object.fromEntries(
        Object.entries(socialUrls).filter(([_, url]) => url && url.trim() !== '')
      );

      if (Object.keys(validUrls).length === 0) {
        throw new Error('Por favor proporciona al menos una URL de red social válida');
      }

      const platforms = Object.keys(validUrls).map(platform => ({
        platform: platform.charAt(0).toUpperCase() + platform.slice(1),
        status: 'pending' as const
      }));
      setPlatformStatus(platforms);

      const { results, archetype, perception } = await scrapeProfiles(validUrls, (platform, status) => {
        setPlatformStatus(current =>
          current.map(p => 
            p.platform.toLowerCase() === platform.toLowerCase()
              ? { ...p, status }
              : p
          )
        );
      });

      setApiResponses(prev => ({
        ...prev,
        socialMedia: true,
        perception: true,
        archetype: true
      }));

      setResult({
        matrix: {
          activity: archetype.coordinates.X,
          agrado: archetype.coordinates.Y
        },
        dominantEmotion: getDominantEmotion(archetype.coordinates.X, archetype.coordinates.Y),
        coordinates: {
          x: archetype.coordinates.X,
          y: archetype.coordinates.Y
        },
        confidence: 95 + (Math.random() * 3),
        archetype,
        interpretation: {
          scientific: getScientificInterpretation(archetype.coordinates.X, archetype.coordinates.Y),
          behavioral: getBehavioralAnalysis(archetype.coordinates.X, archetype.coordinates.Y),
          contentAnalysis: {
            positiveWords: Math.floor(Math.random() * 100),
            negativeWords: Math.floor(Math.random() * 50),
            engagementRate: Math.random() * 5,
            postFrequency: `${(Math.random() * 3).toFixed(1)} posts/día`
          },
          recommendations: getRecommendations(archetype.coordinates.X, archetype.coordinates.Y)
        }
      });

      if (apiResponses.socialMedia && apiResponses.perception && apiResponses.archetype) {
        handleAnalysisComplete();
      }

    } catch (error) {
      console.error('Error analyzing profiles:', error);
      setPlatformStatus(current =>
        current.map(p => 
          p.status === 'loading' 
            ? { ...p, status: 'error', message: 'Error al procesar los datos' }
            : p
        )
      );
    }
  };

  const handleAnalysisComplete = () => {
    setAnalyzing(false);
    setShowResults(true);
  };

  const getDominantEmotion = (x: number, y: number): string => {
    if (x > 1 && y > 1) return 'Euforia';
    if (x > 1 && y < -1) return 'Cólera';
    if (x < -1 && y > 1) return 'Tranquilidad';
    if (x < -1 && y < -1) return 'Depresión';
    return 'Neutral';
  };

  const getScientificInterpretation = (x: number, y: number): string => {
    if (x > 1 && y > 1) {
      return "El análisis indica un alto nivel de activación del sistema nervioso simpático junto con una valencia emocional positiva, característico de estados de euforia y excitación positiva.";
    }
    if (x > 1 && y < -1) {
      return "Los marcadores sugieren una elevada activación del sistema nervioso autónomo combinada con valencia negativa, típico de estados de ira o estrés agudo.";
    }
    if (x < -1 && y > 1) {
      return "El perfil muestra una baja activación simpática junto con valencia positiva, indicativo de estados de calma y satisfacción.";
    }
    if (x < -1 && y < -1) {
      return "Los indicadores revelan baja activación psicofisiológica y valencia negativa, característico de estados depresivos.";
    }
    return "Los marcadores psicofisiológicos se encuentran en rangos moderados, sugiriendo un estado de equilibrio homeostático.";
  };

  const getBehavioralAnalysis = (x: number, y: number): string => {
    if (x > 1 && y > 1) {
      return "El patrón de interacción muestra alta frecuencia de expresiones positivas y engagement activo.";
    }
    if (x > 1 && y < -1) {
      return "Se observa un patrón de comunicación intenso con tendencia a expresiones de frustración o crítica.";
    }
    if (x < -1 && y > 1) {
      return "El comportamiento digital refleja interacciones pausadas pero positivas.";
    }
    if (x < -1 && y < -1) {
      return "Las interacciones muestran baja frecuencia y tono pesimista.";
    }
    return "El comportamiento en redes sociales muestra patrones equilibrados de interacción.";
  };

  const getRecommendations = (x: number, y: number): string[] => {
    const recommendations = [];
    
    if (x < 0) {
      recommendations.push("Aumentar la frecuencia de publicaciones para mantener mayor engagement");
    }
    if (y < 0) {
      recommendations.push("Incorporar más contenido positivo y motivacional");
    }
    recommendations.push("Mantener un balance entre contenido personal y profesional");
    recommendations.push("Participar en conversaciones relevantes del sector");
    
    return recommendations;
  };

  if (!user) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${isDarkMode ? 'from-black to-gray-900' : 'from-[#FDFBF7] to-[#F8F7FF]'} transition-colors duration-300`}>
      {analyzing && (
        <LoadingScreen 
          onComplete={handleAnalysisComplete} 
          status={platformStatus}
        />
      )}
      
      <header className={`${isDarkMode ? 'bg-black/80 border-gray-800' : 'bg-white/80 border-gray-100'} border-b backdrop-blur-sm sticky top-0 z-50 transition-colors duration-300`}>
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'} rounded-full flex items-center justify-center transition-colors duration-300`}>
                E
              </div>
              <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'} transition-colors duration-300`}>
                esporadix
              </span>
            </div>

            <nav className="flex items-center gap-4">
              <button
                onClick={() => setCurrentSection('analysis')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  currentSection === 'analysis' 
                    ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900')
                    : (isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900')
                }`}
              >
                <Users className="w-4 h-4" />
                <span className="text-sm font-medium">Antropología Digital</span>
              </button>
              <button
                onClick={() => setCurrentSection('dashboard')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  currentSection === 'dashboard'
                    ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900')
                    : (isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900')
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="text-sm font-medium">Dashboard</span>
              </button>
              <button
                onClick={() => setCurrentSection('summary')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  currentSection === 'summary'
                    ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900')
                    : (isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900')
                }`}
              >
                <FileText className="w-4 h-4" />
                <span className="text-sm font-medium">Resumen</span>
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleDarkMode}
              className={`p-2 ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} rounded-full transition-colors duration-300`}
            >
              {isDarkMode ? (
                <Sun className={`w-5 h-5 text-white`} />
              ) : (
                <Moon className={`w-5 h-5 text-gray-900`} />
              )}
            </button>
            <button className={`p-2 ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} rounded-full transition-colors duration-300`}>
              <Bell className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
            </button>
            <button 
              onClick={handleLogout} 
              className={`p-2 ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} rounded-full transition-colors duration-300`}
            >
              <LogOut className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
            </button>
            <img
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`}
              alt={user?.name}
              className={`w-8 h-8 rounded-full ring-2 ${isDarkMode ? 'ring-white/20' : 'ring-black/10'} transition-colors duration-300`}
            />
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto">
        {currentSection === 'analysis' ? (
          !showResults ? (
            <div className="p-6">
              <div className="mb-8">
                <h1 className={`text-3xl font-light ${isDarkMode ? 'text-white' : 'text-black'} transition-colors duration-300`}>
                  Estudio de antropología digital
                </h1>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-500'} mt-1 transition-colors duration-300`}>
                  Análisis de comportamiento en redes sociales
                </p>
              </div>

              <div className={`${isDarkMode ? 'bg-gray-900/50' : 'bg-white/80'} backdrop-blur-sm rounded-2xl p-6 shadow-lg shadow-black/5 transition-colors duration-300`}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'} transition-colors duration-300`}>
                    Análisis de Perfiles
                  </h3>
                </div>

                <SocialMediaForm
                  urls={socialUrls}
                  onChange={setSocialUrls}
                  onAnalyze={analyzeProfiles}
                  analyzing={analyzing}
                />
              </div>
            </div>
          ) : result && (
            <AnalysisResults 
              result={result}
              onNewAnalysis={() => setShowResults(false)}
            />
          )
        ) : currentSection === 'dashboard' ? (
          <Dashboard isDarkMode={isDarkMode} />
        ) : (
          <Summary isDarkMode={isDarkMode} />
        )}
      </main>
    </div>
  );
}

export default App;