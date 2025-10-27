import axios from 'axios';
import type { ApifyScrapingResult, SocialMediaUrls, ArchetypeResult } from '../types';

const API_BASE_URL = 'http://127.0.0.1:5000';
const PLATFORM_DELAY = 300000; // 5 minutes in milliseconds

// Configure axios defaults
axios.defaults.headers.post['Content-Type'] = 'application/json';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function scrapeProfiles(
  urls: SocialMediaUrls,
  onStatusUpdate: (platform: string, status: 'pending' | 'loading' | 'success' | 'error') => void
): Promise<{
  results: ApifyScrapingResult[];
  archetype: ArchetypeResult;
  perception: { X: number; Y: number };
}> {
  try {
    const results: ApifyScrapingResult[] = [];
    console.log('Starting API calls...');

    // Process each platform sequentially with 5-minute delays
    for (const [platform, url] of Object.entries(urls)) {
      if (!url) continue;

      onStatusUpdate(platform, 'loading');
      console.log(`Processing ${platform}...`);

      try {
        let response;
        const username = url.replace('@', '');

        // Start the API call
        const apiCall = async () => {
          switch (platform) {
            case 'facebook':
              return axios.post(`${API_BASE_URL}/facebook`, {
                profile_url: url,
                posts_limit: 5,
                comments_limit: 50
              });

            case 'twitter':
              return axios.post(`${API_BASE_URL}/apitwitter`, {
                profile_username: username,
                tweets_limit: 10,
                comments_per_tweet: 50
              });

            case 'tiktok':
              return axios.post(`${API_BASE_URL}/tiktok`, {
                profile_username: username,
                video_limit: 10,
                comments_per_post: 30
              });

            case 'instagram':
              return axios.post(`${API_BASE_URL}/instagram`, {
                username: username,
                posts_limit: 10,
                comments_limit: 24
              });
          }
        };

        // Execute API call and wait for 5 minutes
        const [apiResponse] = await Promise.all([
          apiCall(),
          delay(PLATFORM_DELAY)
        ]);

        if (apiResponse) {
          response = apiResponse;
          console.log(`${platform} response:`, response.data);
          results.push(response.data);
          onStatusUpdate(platform, 'success');
        }
      } catch (error) {
        console.error(`Error processing ${platform}:`, error);
        onStatusUpdate(platform, 'error');
        // Continue with next platform even if current one fails
        continue;
      }
    }

    console.log('Getting perception data...');
    // Wait 5 minutes for perception data
    const [perceptionResponse] = await Promise.all([
      axios.post(`${API_BASE_URL}/apipercepcion`, {}),
      delay(PLATFORM_DELAY)
    ]);
    console.log('Perception response:', perceptionResponse.data);

    console.log('Getting archetype data...');
    // Wait 5 minutes for archetype data
    const [archetypeResponse] = await Promise.all([
      axios.post(`${API_BASE_URL}/apiarquetipo`, {}),
      delay(PLATFORM_DELAY)
    ]);
    console.log('Archetype response:', archetypeResponse.data);

    return {
      results,
      perception: perceptionResponse.data,
      archetype: {
        name: archetypeResponse.data.arquetipo,
        description: archetypeResponse.data.descripcion,
        coordinates: archetypeResponse.data.coordenadas
      }
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('API Error:', error.response?.data || error.message);
      throw new Error(`API Error: ${error.response?.data?.message || error.message}`);
    }
    throw error;
  }
}