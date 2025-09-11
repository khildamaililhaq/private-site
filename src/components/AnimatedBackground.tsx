'use client'

import { Box } from '@mui/material';
import styles from '../app/page.module.css';
import LottieBackground from './LottieBackground';

interface AnimatedBackgroundProps {
  variant?: 'default' | 'minimal' | 'dense';
  showDecorativeElements?: boolean;
  lottieAnimation?: {
    data?: any;
    url?: string;
    opacity?: number;
    speed?: number;
  };
  children?: React.ReactNode;
}

export default function AnimatedBackground({
  variant = 'default',
  showDecorativeElements = true,
  lottieAnimation,
  children
}: AnimatedBackgroundProps) {
  const getDecorativeElements = () => {
    if (!showDecorativeElements) return null;

    switch (variant) {
      case 'minimal':
        return (
          <Box className={styles.decorativeCircle} sx={{
            width: 150,
            height: 150,
            top: '20%',
            right: '10%',
            animationDelay: '0s',
            opacity: 0.4
          }} />
        );

      case 'dense':
        return (
          <>
            <Box className={styles.decorativeCircle} sx={{
              width: 200,
              height: 200,
              top: '10%',
              left: '5%',
              animationDelay: '0s'
            }} />
            <Box className={styles.decorativeSquare} sx={{
              width: 150,
              height: 150,
              top: '60%',
              right: '8%',
              animationDelay: '2s',
              borderRadius: 2
            }} />
            <Box className={styles.decorativeCircle} sx={{
              width: 100,
              height: 100,
              bottom: '20%',
              left: '15%',
              animationDelay: '4s'
            }} />
            <Box className={styles.decorativeSquare} sx={{
              width: 120,
              height: 120,
              top: '40%',
              left: '60%',
              animationDelay: '1s',
              borderRadius: 1
            }} />
            <Box className={styles.decorativeHeart} sx={{
              width: 80,
              height: 80,
              top: '25%',
              right: '20%',
              animationDelay: '3s',
              opacity: 0.4
            }} />
            <Box className={styles.decorativeStar} sx={{
              width: 60,
              height: 60,
              bottom: '30%',
              right: '25%',
              animationDelay: '5s',
              opacity: 0.4
            }} />
            <Box className={styles.decorativeCircle} sx={{
              width: 50,
              height: 50,
              top: '70%',
              left: '30%',
              animationDelay: '1.5s',
              opacity: 0.4
            }} />
          </>
        );

      default: // 'default'
        return (
          <>
            <Box className={styles.decorativeCircle} sx={{
              width: 200,
              height: 200,
              top: '10%',
              left: '5%',
              animationDelay: '0s',
              opacity: 0.4
            }} />
            <Box className={styles.decorativeSquare} sx={{
              width: 150,
              height: 150,
              top: '60%',
              right: '8%',
              animationDelay: '2s',
              borderRadius: 2,
              opacity: 0.4
            }} />
            <Box className={styles.decorativeCircle} sx={{
              width: 100,
              height: 100,
              bottom: '20%',
              left: '15%',
              animationDelay: '4s',
              opacity: 0.4
            }} />
            <Box className={styles.decorativeHeart} sx={{
              width: 80,
              height: 80,
              top: '30%',
              right: '15%',
              animationDelay: '1s',
              opacity: 0.4
            }} />
            <Box className={styles.decorativeStar} sx={{
              width: 60,
              height: 60,
              bottom: '25%',
              right: '20%',
              animationDelay: '3s',
              opacity: 0.4
            }} />
          </>
        );
    }
  };

  return (
    <Box
      className={lottieAnimation ? '' : styles.backgroundPattern}
      sx={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(245, 245, 245, 0.9) 100%)'
      }}
    >
      {/* Lottie Animation Background */}
      {lottieAnimation && (
        <LottieBackground
          animationData={lottieAnimation.data}
          animationUrl={lottieAnimation.url}
          opacity={lottieAnimation.opacity || 0.1}
          speed={lottieAnimation.speed || 1}
        />
      )}

      {/* Decorative Elements (only if no Lottie animation) */}
      {!lottieAnimation && showDecorativeElements && getDecorativeElements()}

      {/* Content */}
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        {children}
      </Box>
    </Box>
  );
}