import React from 'react';
import { Instagram, Facebook, Twitter, BookText as TikTok } from 'lucide-react';
import type { SocialMediaUrls } from '../types';

interface SocialMediaFormProps {
  urls: SocialMediaUrls;
  onChange: (urls: SocialMediaUrls) => void;
  onAnalyze: () => void;
  analyzing: boolean;
}

export function SocialMediaForm({ urls, onChange, onAnalyze, analyzing }: SocialMediaFormProps) {
  const handleChange = (platform: keyof SocialMediaUrls) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // Remove @ symbol if present for Twitter, TikTok, and Instagram
    if (platform !== 'facebook' && value.startsWith('@')) {
      value = value.substring(1);
    }
    onChange({ ...urls, [platform]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze();
  };

  const socialInputs = [
    {
      platform: 'facebook',
      icon: <Facebook className="w-5 h-5" />,
      label: 'Facebook',
      placeholder: 'https://www.facebook.com/username',
      gradient: 'from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/20'
    },
    {
      platform: 'twitter',
      icon: <Twitter className="w-5 h-5" />,
      label: 'Twitter (X)',
      placeholder: 'username',
      gradient: 'from-sky-500/10 to-blue-500/10 dark:from-sky-500/20 dark:to-blue-500/20'
    },
    {
      platform: 'tiktok',
      icon: <TikTok className="w-5 h-5" />,
      label: 'TikTok',
      placeholder: 'username',
      gradient: 'from-gray-500/10 to-zinc-500/10 dark:from-gray-400/20 dark:to-zinc-400/20'
    },
    {
      platform: 'instagram',
      icon: <Instagram className="w-5 h-5" />,
      label: 'Instagram',
      placeholder: 'username',
      gradient: 'from-pink-500/10 to-purple-500/10 dark:from-pink-500/20 dark:to-purple-500/20'
    }
  ];

  const hasValidUrl = Object.values(urls).some(url => url && url.trim() !== '');

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {socialInputs.map(({ platform, icon, label, placeholder, gradient }) => (
          <div 
            key={platform} 
            className={`relative bg-gradient-to-br ${gradient} rounded-xl p-6`}
          >
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
              {label}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500 dark:text-gray-400">
                {icon}
              </span>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 focus:border-transparent transition-shadow text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                placeholder={placeholder}
                value={urls[platform as keyof SocialMediaUrls] || ''}
                onChange={handleChange(platform as keyof SocialMediaUrls)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={analyzing || !hasValidUrl}
          className="px-6 py-2.5 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-100 dark:to-gray-200 text-white dark:text-gray-900 rounded-lg hover:from-gray-800 hover:to-gray-700 dark:hover:from-white dark:hover:to-gray-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all shadow-lg shadow-gray-900/10 dark:shadow-white/10 hover:shadow-gray-900/20 dark:hover:shadow-white/20"
        >
          {analyzing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white dark:border-gray-900"></div>
              <span>Analizando...</span>
            </>
          ) : (
            'Analizar Perfiles'
          )}
        </button>
      </div>
    </form>
  );
}