import React, { useEffect, useState } from 'react';
import { Brain, Activity, MessageCircle, AlertCircle } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
  status: {
    platform: string;
    status: 'pending' | 'loading' | 'success' | 'error';
    message?: string;
  }[];
}

export function LoadingScreen({ onComplete, status }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 45000; // 45 seconds

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(interval);
        onComplete();
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-md z-50 flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 mb-4">
            <Brain className="w-8 h-8 text-gray-900" />
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-2">Analizando Perfiles</h2>
          <p className="text-gray-500">Procesando datos de redes sociales</p>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-8">
          <div 
            className="h-full bg-gray-900 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Platform Status */}
        <div className="space-y-4">
          {status.map((platform, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg p-4 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">{platform.platform}</span>
                <StatusIcon status={platform.status} />
              </div>
              {platform.message && (
                <p className="text-sm text-gray-500 mt-1">{platform.message}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusIcon({ status }: { status: 'pending' | 'loading' | 'success' | 'error' }) {
  switch (status) {
    case 'pending':
      return <Activity className="w-5 h-5 text-gray-400" />;
    case 'loading':
      return <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />;
    case 'success':
      return <MessageCircle className="w-5 h-5 text-green-500" />;
    case 'error':
      return <AlertCircle className="w-5 h-5 text-red-500" />;
  }
}