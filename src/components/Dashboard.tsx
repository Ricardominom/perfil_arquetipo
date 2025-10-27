import React, { useState, useEffect } from 'react';
import { 
  Activity,
  BarChart2,
  Clock,
  TrendingUp,
  Target,
  ChevronUp,
  ChevronDown,
  Sun,
  Moon,
  Users,
  PieChart,
  BarChart,
  Eye,
  Share2,
  MessageCircle,
  Heart,
  Zap,
  Award,
  TrendingDown,
  UserCheck,
  Globe
} from 'lucide-react';
import { EmotionalGrid } from './EmotionalGrid';

interface DashboardProps {
  isDarkMode: boolean;
}

interface MetricCard {
  title: string;
  value: number;
  previousValue: number;
  icon: React.ReactNode;
  color: string;
}

interface ProgressData {
  label: string;
  value: number;
  color: string;
}

interface ObjectiveData {
  label: string;
  value: number;
  progress: number;
}

interface CampaignData {
  name: string;
  impressions: string;
  ctr: string;
  views: string;
  spent: string;
  engagement?: string;
  shares?: string;
  comments?: string;
  likes?: string;
  reach?: string;
}

interface SocialMetric {
  platform: string;
  followers: string;
  engagement: string;
  growth: string;
  icon: React.ReactNode;
  color: string;
}

const getStatusColor = (value: number): string => {
  if (value >= 80) return 'text-emerald-500';
  if (value >= 60) return 'text-amber-500';
  return 'text-red-500';
};

const getProgressColor = (value: number): string => {
  if (value >= 80) return 'from-emerald-500 to-emerald-600';
  if (value >= 60) return 'from-amber-500 to-amber-600';
  return 'from-red-500 to-red-600';
};

export function Dashboard({ isDarkMode }: DashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [emotionalMatrix, setEmotionalMatrix] = useState({
    activity: 1.5,
    agrado: 2.0
  });

  const [metrics, setMetrics] = useState<MetricCard[]>([
    { title: 'Transcurrido', value: 65.11, previousValue: 65.11, icon: <Clock className="w-4 h-4" />, color: 'text-emerald-500' },
    { title: 'Avance Diario', value: 6.15, previousValue: 6.15, icon: <Activity className="w-4 h-4" />, color: 'text-emerald-500' },
    { title: 'Avance Semanal', value: 20.58, previousValue: 20.58, icon: <TrendingUp className="w-4 h-4" />, color: 'text-emerald-500' },
    { title: 'Avance Mensual', value: 67.51, previousValue: 67.51, icon: <BarChart2 className="w-4 h-4" />, color: 'text-emerald-500' },
    { title: 'Cumplimiento', value: 91.25, previousValue: 91.25, icon: <Target className="w-4 h-4" />, color: 'text-emerald-500' }
  ]);

  const [progress, setProgress] = useState<ProgressData[]>([
    { label: 'Estrategia', value: 100, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Set Up', value: 93.75, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Acompañamiento', value: 75, color: 'from-blue-500 to-blue-600' },
    { label: 'Gerencia Digital', value: 66.67, color: 'from-amber-500 to-amber-600' },
    { label: 'Innovación', value: 72.43, color: 'from-amber-500 to-amber-600' },
    { label: 'Atención al Cliente', value: 84.56, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Estrategia Avanzada', value: 95.30, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Transformación Digital', value: 68.24, color: 'from-amber-500 to-amber-600' },
    { label: 'Desarrollo Comunitario', value: 88.92, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Gestión de Crisis', value: 76.45, color: 'from-amber-500 to-amber-600' },
    { label: 'Análisis de Datos', value: 92.18, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Optimización SEO', value: 81.73, color: 'from-emerald-500 to-emerald-600' }
  ]);

  const [objectives] = useState<ObjectiveData[]>([
    { label: 'Adjetivación', value: 8, progress: 100 },
    { label: 'Resonancia partidista', value: 7, progress: 90 },
    { label: 'Aumento de conocim.', value: 3, progress: 40 },
    { label: 'Resonancia microseg.', value: 3, progress: 40 },
    { label: 'Estrategia general', value: 2, progress: 25 }
  ]);

  const [campaigns] = useState<CampaignData[]>([
    {
      name: 'Animalistas / Ambientalistas',
      impressions: '1,072,866',
      ctr: '0.84%',
      views: '9,012',
      spent: '$3,070.55',
      engagement: '4.2%',
      shares: '1,245',
      comments: '3,567',
      likes: '12,890',
      reach: '890,234'
    },
    {
      name: 'Audacia de la transformación',
      impressions: '453,224',
      ctr: '0.84%',
      views: '4,033',
      spent: '$1,356.60',
      engagement: '3.8%',
      shares: '892',
      comments: '2,345',
      likes: '8,901',
      reach: '378,123'
    },
    {
      name: 'Desarrollo Sostenible',
      impressions: '652,300',
      ctr: '1.22%',
      views: '5,789',
      spent: '$1,230.45',
      engagement: '5.1%',
      shares: '1,567',
      comments: '4,123',
      likes: '15,678',
      reach: '543,210'
    },
    {
      name: 'Innovación Social',
      impressions: '923,488',
      ctr: '1.89%',
      views: '8,112',
      spent: '$2,567.89',
      engagement: '6.3%',
      shares: '2,345',
      comments: '5,678',
      likes: '23,456',
      reach: '789,012'
    },
    {
      name: 'Educación Digital',
      impressions: '789,456',
      ctr: '1.56%',
      views: '6,789',
      spent: '$1,890.34',
      engagement: '4.8%',
      shares: '1,890',
      comments: '4,567',
      likes: '18,901',
      reach: '654,321'
    },
    {
      name: 'Transformación Urbana',
      impressions: '567,890',
      ctr: '1.34%',
      views: '5,678',
      spent: '$1,567.89',
      engagement: '4.5%',
      shares: '1,234',
      comments: '3,456',
      likes: '14,567',
      reach: '456,789'
    }
  ]);

  const [socialMetrics] = useState<SocialMetric[]>([
    {
      platform: 'Facebook',
      followers: '1.2M',
      engagement: '4.8%',
      growth: '+2.3%',
      icon: <Users className="w-4 h-4" />,
      color: 'text-blue-500'
    },
    {
      platform: 'Twitter',
      followers: '892K',
      engagement: '3.2%',
      growth: '+1.7%',
      icon: <MessageCircle className="w-4 h-4" />,
      color: 'text-sky-500'
    },
    {
      platform: 'Instagram',
      followers: '756K',
      engagement: '5.6%',
      growth: '+3.1%',
      icon: <Heart className="w-4 h-4" />,
      color: 'text-pink-500'
    },
    {
      platform: 'TikTok',
      followers: '445K',
      engagement: '7.2%',
      growth: '+4.5%',
      icon: <Zap className="w-4 h-4" />,
      color: 'text-purple-500'
    }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateData = () => {
      setMetrics(current => 
        current.map(metric => {
          const variation = (Math.random() * 10) - 5;
          const newValue = Math.max(0, Math.min(100, metric.value + variation));
          return {
            ...metric,
            previousValue: metric.value,
            value: Number(newValue.toFixed(2)),
            color: getStatusColor(newValue)
          };
        })
      );

      setProgress(current =>
        current.map(item => {
          const variation = (Math.random() * 10) - 5;
          const newValue = Math.max(0, Math.min(100, item.value + variation));
          return {
            ...item,
            value: Number(newValue.toFixed(2)),
            color: getProgressColor(newValue)
          };
        })
      );

      setEmotionalMatrix(current => {
        const activityVariation = (Math.random() * 0.4) - 0.2;
        const agradoVariation = (Math.random() * 0.4) - 0.2;
        return {
          activity: Math.max(-3, Math.min(3, current.activity + activityVariation)),
          agrado: Math.max(-3, Math.min(3, current.agrado + agradoVariation))
        };
      });
    };

    const interval = setInterval(updateData, Math.random() * (15000 - 8000) + 8000);
    return () => clearInterval(interval);
  }, []);

  const CampaignCard = ({ campaign }: { campaign: CampaignData }) => (
    <div className={`${isDarkMode ? 'bg-navy-900/30' : 'bg-white/80'} rounded-lg p-3 shadow-sm`}>
      <h4 className="text-xs font-medium mb-2 truncate">{campaign.name}</h4>
      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-blue-500" />
          <div>
            <p className="text-[10px] text-gray-500">Vistas</p>
            <p className="text-xs font-medium">{campaign.views}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <BarChart className="w-4 h-4 text-green-500" />
          <div>
            <p className="text-[10px] text-gray-500">CTR</p>
            <p className="text-xs font-medium">{campaign.ctr}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-purple-500" />
          <div>
            <p className="text-[10px] text-gray-500">Impresiones</p>
            <p className="text-xs font-medium">{campaign.impressions}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <PieChart className="w-4 h-4 text-amber-500" />
          <div>
            <p className="text-[10px] text-gray-500">Gastado</p>
            <p className="text-xs font-medium">{campaign.spent}</p>
          </div>
        </div>
        {campaign.engagement && (
          <>
            <div className="flex items-center gap-2">
              <Share2 className="w-4 h-4 text-indigo-500" />
              <div>
                <p className="text-[10px] text-gray-500">Compartidos</p>
                <p className="text-xs font-medium">{campaign.shares}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-sky-500" />
              <div>
                <p className="text-[10px] text-gray-500">Comentarios</p>
                <p className="text-xs font-medium">{campaign.comments}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500" />
              <div>
                <p className="text-[10px] text-gray-500">Me gusta</p>
                <p className="text-xs font-medium">{campaign.likes}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-teal-500" />
              <div>
                <p className="text-[10px] text-gray-500">Alcance</p>
                <p className="text-xs font-medium">{campaign.reach}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className={`h-[calc(100vh-4rem)] ${isDarkMode ? 'bg-navy-950 text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-300`}>
      <div className="h-full p-3 grid grid-cols-12 gap-3">
        {/* Left Column - Profile and Progress */}
        <div className="col-span-3 grid grid-rows-[auto_1fr] gap-3">
          {/* Profile Card - More Compact */}
          <div className={`${isDarkMode ? 'bg-navy-900/50' : 'bg-white'} rounded-lg p-3 shadow-sm`}>
            <div className="flex items-center gap-2">
              <img
                src="https://images.unsplash.com/photo-1566753323558-f4e0952af115?q=80&w=200&h=200&auto=format&fit=crop"
                alt="Manfred Reyes Villa"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h2 className="text-base font-semibold">Manfred Reyes Villa</h2>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-xs text-gray-400">Presidencia</span>
                  <span className="text-gray-400">|</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-gray-400">Bolivia</span>
                    <img src="https://flagcdn.com/bo.svg" alt="Bolivia" className="w-3 h-2" />
                  </div>
                </div>
                <div className="flex gap-1 mt-1">
                  <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-500 rounded text-[10px]">Activo</span>
                  <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-500 rounded text-[10px]">Verificado</span>
                </div>
              </div>
            </div>
            
            {/* Social Media Stats - Compact Grid */}
            <div className="grid grid-cols-2 gap-2 mt-3">
              {socialMetrics.map((metric, index) => (
                <div key={index} className={`${isDarkMode ? 'bg-navy-800/50' : 'bg-gray-50'} p-2 rounded-lg`}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className={metric.color}>{metric.icon}</span>
                    <span className="text-[10px] font-medium">{metric.platform}</span>
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[9px] text-gray-500">Seguidores</span>
                      <span className="text-[10px] font-medium">{metric.followers}</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[9px] text-gray-500">Engagement</span>
                      <span className="text-[10px] font-medium">{metric.engagement}</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[9px] text-gray-500">Crecimiento</span>
                      <span className="text-[10px] font-medium text-emerald-500">{metric.growth}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Areas - Scrollable Container */}
          <div className={`${isDarkMode ? 'bg-navy-900/50' : 'bg-white'} rounded-lg p-3 shadow-sm overflow-auto`}>
            <h3 className="text-xs font-semibold mb-3">Progreso por Áreas</h3>
            <div className="space-y-2">
              {progress.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs mb-0.5">
                    <span className="truncate">{item.label}</span>
                    <span className={
                      item.value >= 80 ? 'text-emerald-500' :
                      item.value >= 60 ? 'text-amber-500' : 'text-red-500'
                    }>{item.value.toFixed(1)}%</span>
                  </div>
                  <div className={`h-1.5 ${isDarkMode ? 'bg-navy-800/50' : 'bg-gray-100'} rounded-full overflow-hidden`}>
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-300`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Column - Metrics and Campaigns */}
        <div className="col-span-6 grid grid-rows-[auto_1fr] gap-3">
          {/* Metrics Grid - More Compact */}
          <div className="grid grid-cols-5 gap-2">
            {metrics.map((metric, index) => (
              <div 
                key={index}
                className={`${isDarkMode ? 'bg-navy-900/50' : 'bg-white'} rounded-lg p-2 relative overflow-hidden shadow-sm`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-gray-400 text-xs">{metric.title}</span>
                  <span className={metric.color}>{metric.icon}</span>
                </div>
                <div className="flex items-end gap-1">
                  <p className={`text-base font-bold ${metric.color}`}>
                    {metric.value.toFixed(1)}%
                  </p>
                  {metric.value !== metric.previousValue && (
                    <div className="flex items-center text-[10px]">
                      {metric.value > metric.previousValue ? (
                        <ChevronUp className="w-3 h-3 text-emerald-500" />
                      ) : (
                        <ChevronDown className="w-3 h-3 text-red-500" />
                      )}
                      <span className={metric.value > metric.previousValue ? 'text-emerald-500' : 'text-red-500'}>
                        {Math.abs(metric.value - metric.previousValue).toFixed(1)}%
                      </span>
                    </div>
                  )}
                </div>
                <div 
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r transition-all duration-300"
                  style={{ 
                    width: `${metric.value}%`,
                    background: `linear-gradient(to right, 
                      ${metric.value < 60 ? '#ef4444' : metric.value < 80 ? '#f59e0b' : '#10b981'}, 
                      ${metric.value < 60 ? '#dc2626' : metric.value < 80 ? '#d97706' : '#059669'})`
                  }}
                />
              </div>
            ))}
          </div>

          {/* Campaigns Grid - Scrollable Container */}
          <div className={`${isDarkMode ? 'bg-navy-900/50' : 'bg-white'} rounded-lg p-3 shadow-sm overflow-auto`}>
            <h3 className="text-xs font-semibold mb-3">Microcampañas</h3>
            <div className="grid grid-cols-2 gap-2">
              {campaigns.map((campaign, index) => (
                <CampaignCard key={index} campaign={campaign} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Archetype and Matrix */}
        <div className="col-span-3 grid grid-rows-[auto_1fr] gap-3">
          {/* Archetype Profile - More Compact */}
          <div className={`${isDarkMode ? 'bg-navy-900/50' : 'bg-white'} rounded-lg p-3 shadow-sm`}>
            <h3 className="text-xs font-semibold mb-2">Perfil Arquetípico</h3>
            <div className="space-y-2">
              {[
                { name: 'Héroe', value: 85, color: 'from-blue-500 to-blue-600' },
                { name: 'Gobernante', value: 90, color: 'from-amber-500 to-amber-600' },
                { name: 'Sabio', value: 65, color: 'from-purple-500 to-purple-600' },
                { name: 'Creador', value: 45, color: 'from-emerald-500 to-emerald-600' }
              ].map((archetype) => (
                <div key={archetype.name}>
                  <div className="flex justify-between text-xs mb-0.5">
                    <span>{archetype.name}</span>
                    <span>{archetype.value}%</span>
                  </div>
                  <div className={`h-1.5 ${isDarkMode ? 'bg-navy-800/50' : 'bg-gray-100'} rounded-full overflow-hidden`}>
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${archetype.color}`}
                      style={{ width: `${archetype.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Emotional Matrix */}
          <div className={`${isDarkMode ? 'bg-navy-900/50' : 'bg-white'} rounded-lg p-3 shadow-sm`}>
            <h3 className="text-xs font-semibold mb-2">Matriz Emocional</h3>
            <EmotionalGrid matrix={emotionalMatrix} isDarkMode={isDarkMode} />
          </div>
        </div>
      </div>
    </div>
  );
}