'use client';

// Libraries
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import type { EmotionCache } from '@emotion/cache'; // Type-only import

// Function to create Emotion caches
export const createEmotionCache = (): EmotionCache =>
  createCache({ key: 'css', prepend: true }); // Default cache for custom styles

// Create MUI-specific Emotion cache
export const createMuiEmotionCache = (): EmotionCache =>
  createCache({ key: 'mui', prepend: true }); // Cache for MUI styles

// Default client-side Emotion cache (for custom styles)
const clientSideEmotionCache = createEmotionCache();

// MUI Emotion cache (for MUI components)
const muiCache = createMuiEmotionCache();

// EmotionCache Provider Component
type EmotionCacheProps = {
  children: React.ReactNode;
  cache?: EmotionCache; // Optional custom cache
};

const EmotionCache = ({
  children,
  cache = clientSideEmotionCache,
}: EmotionCacheProps) => {
  return (
    // First CacheProvider for MUI styles
    <CacheProvider value={muiCache}>
      {/* Second CacheProvider for custom styles */}
      <CacheProvider value={cache}>{children}</CacheProvider>
    </CacheProvider>
  );
};

export default EmotionCache;
