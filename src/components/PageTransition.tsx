'use client'

import { useEffect, useState, useRef } from 'react';
import { Box, Typography } from '@mui/material';
import { usePathname } from 'next/navigation';
import styles from '../app/page.module.css';
import LottieBackground from './LottieBackground';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingText, setLoadingText] = useState('Loading...');
  const pathname = usePathname();
  const isFirstLoad = useRef(true);
  const previousPathname = useRef(pathname);

  // Array of random loading messages
  const loadingMessages = [
    'Loading...',
    'Almost there...',
    'We will be there...',
    'Wait a minute...',
    'A second...',
    'Getting ready...',
    'Just a moment...',
    'Preparing...',
    'Setting things up...'
  ];

  useEffect(() => {
    // Only show loading on first page load, not on navigation
    if (isFirstLoad.current) {
      // Show loading screen immediately with first message
      setIsLoading(true);
      const randomIndex = Math.floor(Math.random() * loadingMessages.length);
      setLoadingText(loadingMessages[randomIndex]);

      // Change to another random message after a short delay
      const textTimer1 = setTimeout(() => {
        let newIndex;
        do {
          newIndex = Math.floor(Math.random() * loadingMessages.length);
        } while (newIndex === randomIndex);
        setLoadingText(loadingMessages[newIndex]);
      }, 400);

      // Change to a third random message
      const textTimer2 = setTimeout(() => {
        let newIndex;
        do {
          newIndex = Math.floor(Math.random() * loadingMessages.length);
        } while (newIndex === randomIndex);
        setLoadingText(loadingMessages[newIndex]);
      }, 800);

      // Complete loading after sufficient time for Lottie to load
      const completeTimer = setTimeout(() => {
        setIsLoading(false);
        isFirstLoad.current = false;
      }, 1500);

      return () => {
        clearTimeout(textTimer1);
        clearTimeout(textTimer2);
        clearTimeout(completeTimer);
      };
    } else {
      // For navigation, just show a brief transition without loading screen
      setIsLoading(false);
    }

    previousPathname.current = pathname;
  }, [pathname]);

  return (
    <>
      {isLoading && isFirstLoad.current && (
        <Box
          className={styles.loadingGlow}
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
            bgcolor: 'rgba(255, 255, 255, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}
        >
          {/* Animated Lottie Rocket */}
          <Box
            sx={{
              width: 120,
              height: 120,
              mb: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            <LottieBackground
              animationUrl="/rocket.json"
              opacity={1}
              speed={1.2}
              loop={true}
              autoplay={true}
              zIndex={1}
            />
          </Box>

          {/* Loading Text */}
          <Typography
            variant="h6"
            sx={{
              color: 'text.primary',
              mb: 2,
              textAlign: 'center',
              fontWeight: '600',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
          >
            {loadingText}
          </Typography>

          {/* Animated Dots */}
          <Box className={styles.loadingDots} sx={{ display: 'flex', gap: 1 }}>
            <Box component="span" />
            <Box component="span" />
            <Box component="span" />
          </Box>

          {/* Shimmer Effect */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 3,
              bgcolor: 'rgba(25, 118, 210, 0.2)',
              overflow: 'hidden',
              borderRadius: '0 0 20px 20px'
            }}
          >
            <Box
              className={styles.shimmerSkeleton}
              sx={{
                height: '100%',
                width: '100%',
                bgcolor: 'primary.main'
              }}
            />
          </Box>
        </Box>
      )}

      <Box
        className={`${styles.pageTransition} ${isLoading && isFirstLoad.current ? styles.fadeOut : styles.fadeIn}`}
        sx={{
          minHeight: '100vh',
          transition: isFirstLoad.current ? 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' : 'none'
        }}
      >
        {children}
      </Box>
    </>
  );
}