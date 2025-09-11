'use client'

import { useEffect, useState } from 'react';
import Lottie from 'lottie-react';
import { Box } from '@mui/material';

/**
 * LottieBackground Component
 *
 * How to get Lottie animations:
 * 1. Go to https://lottiefiles.com/
 * 2. Search for free animations
 * 3. Download as Lottie JSON (.json file)
 * 4. Place in your public folder
 * 5. Use the URL: '/animation-name.json'
 *
 * Popular Lottie sources:
 * - https://lottiefiles.com/featured
 * - https://airbnb.io/lottie/
 * - https://icons8.com/lotties
 */

interface LottieBackgroundProps {
  animationData?: any;
  animationUrl?: string;
  loop?: boolean;
  autoplay?: boolean;
  speed?: number;
  opacity?: number;
  position?: 'absolute' | 'fixed';
  zIndex?: number;
  className?: string;
}

export default function LottieBackground({
  animationData,
  animationUrl,
  loop = true,
  autoplay = true,
  speed = 1,
  opacity = 0.1,
  position = 'absolute',
  zIndex = -1,
  className
}: LottieBackgroundProps) {
  const [animation, setAnimation] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (animationData) {
      setAnimation(animationData);
      setIsLoading(false);
    } else if (animationUrl) {
      // Preload the animation
      const preloadAnimation = async () => {
        try {
          const response = await fetch(animationUrl);
          const data = await response.json();
          setAnimation(data);
          setIsLoading(false);
        } catch (error) {
          console.error('Error loading Lottie animation:', error);
          setIsLoading(false);
        }
      };

      preloadAnimation();
    }
  }, [animationUrl, animationData]);

  // Always show the container, just show loading state inside
  return (
    <Box
      sx={{
        position,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      className={className}
    >
      {isLoading || !animation ? (
        // Show loading indicator while animation loads
        <Box
          sx={{
            width: 120,
            height: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            bgcolor: 'rgba(255, 255, 255, 0.1)',
            border: '2px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              border: '3px solid rgba(255, 255, 255, 0.3)',
              borderTop: '3px solid rgba(255, 255, 255, 0.8)',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}
          />
        </Box>
      ) : (
        // Show the actual Lottie animation
        <Lottie
          animationData={animation}
          loop={loop}
          autoplay={autoplay}
          style={{
            width: '120px',
            height: '120px',
            opacity
          }}
        />
      )}

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </Box>
  );

  return (
    <Box
      sx={{
        position,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex,
        opacity,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
      className={className}
    >
      <Lottie
        animationData={animation}
        loop={loop}
        autoplay={autoplay}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        }}
      />
    </Box>
  );
}