export interface EmotionalMatrix {
  activity: number;    // Range from -3 to 3
  agrado: number;     // Range from -3 to 3
}

export interface HumorMatrix {
  sarcasm: number;      // Range from 0 to 1
  wordplay: number;     // Range from 0 to 1
  memeReference: number; // Range from 0 to 1
  situational: number;   // Range from 0 to 1
}

export interface ArchetypeResult {
  name: string;
  description: string;
  coordinates: {
    X: number;
    Y: number;
  };
}

export interface AnalysisResult {
  matrix: EmotionalMatrix;
  dominantEmotion: string;
  coordinates: {
    x: number;
    y: number;
  };
  confidence: number;
  archetype: ArchetypeResult;
  interpretation: {
    scientific: string;
    behavioral: string;
    contentAnalysis: {
      positiveWords: number;
      negativeWords: number;
      engagementRate: number;
      postFrequency: string;
    };
    recommendations: string[];
  };
}

export interface EmotionCell {
  name: string;
  color: string;
  x: number;
  y: number;
}

export interface User {
  email: string;
  name: string;
}

export interface SocialMediaUrls {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  tiktok?: string;
}

export interface ApifyScrapingResult {
  posts: Array<{
    text: string;
    timestamp: string;
    engagement: {
      likes: number;
      comments: number;
      shares?: number;
    };
    sentiment: number;  // Range from -1 to 1
  }>;
  profile: {
    followers: number;
    following: number;
    postsCount: number;
  };
  metrics: {
    positiveCount: number;
    negativeCount: number;
    averageSentiment: number;
  };
  perception?: {
    X: number;
    Y: number;
  };
}