'use client'

import { useState, useEffect } from 'react';
import { Container, Typography, Box } from '@mui/material';
import { Home, Work, Description, BusinessCenter, Handshake } from '@mui/icons-material';
import styles from '../app/page.module.css';
import { Profile } from '../types';

interface HeaderProps {
  activeTab?: 'home' | 'projects' | 'cv' | 'hire';
}

export default function Header({ activeTab = 'home' }: HeaderProps) {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/portfolio/profile');
      const result = await response.json();

      if (result.success) {
        setProfile(result.data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };
  return (
    <Box className={styles.cheerfulPattern} sx={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      background: '#e3f2fd',
      borderBottom: '2px solid rgba(255, 105, 180, 0.3)',
      backdropFilter: 'blur(12px)',
      boxShadow: '0 4px 20px rgba(255, 105, 180, 0.1)',
      overflow: 'hidden'
    }}>
      {/* Decorative Elements */}
      <Box className={styles.decorativeCircle} sx={{
        width: 60,
        height: 60,
        top: '10%',
        right: '5%',
        animationDelay: '0s',
        opacity: 0.3
      }} />
      <Box className={styles.decorativeHeart} sx={{
        width: 40,
        height: 40,
        top: '20%',
        left: '10%',
        animationDelay: '1s',
        opacity: 0.3
      }} />
      <Box className={styles.decorativeStar} sx={{
        width: 30,
        height: 30,
        bottom: '15%',
        right: '15%',
        animationDelay: '2s',
        opacity: 0.3
      }} />
      <Container maxWidth="lg">
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          py: 2,
          perspective: '1000px'
        }}>
          {/* Logo/Name */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              overflow: 'hidden',
              border: '2px solid',
              borderColor: 'primary.main',
              flexShrink: 0,
              animation: 'bounce 2s infinite',
              transition: 'transform 0.6s',
              transformStyle: 'preserve-3d',
              '&:hover': {
                animation: 'none',
                transform: 'rotateY(180deg)',
              }
            }}>
              <img
                src={profile?.photoUrl || "/profile.jpg"}
                alt={profile?.name || "Profile"}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: 'text.primary',
                fontSize: '1.25rem'
              }}
            >
              {profile?.name || "Loading..."}
            </Typography>
          </Box>

          {/* Navigation */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            {[
              { href: '/', label: 'Home', tab: 'home', icon: Home, color: '#2196F3' },
              { href: '/projects', label: 'Projects', tab: 'projects', icon: Work, color: '#4CAF50' },
              { href: '/cv', label: 'CV', tab: 'cv', icon: Description, color: '#FF9800' },
              { href: '/hire', label: 'Hire Me', tab: 'hire', icon: Handshake, color: '#9C27B0' }
            ].map(({ href, label, tab, icon: Icon, color }) => (
              <a key={href} href={href} style={{ textDecoration: 'none' }}>
                <Box sx={{
                  px: 2,
                  py: 1.5,
                  borderRadius: 2,
                  color: activeTab === tab ? 'primary.main' : 'text.secondary',
                  fontWeight: activeTab === tab ? 600 : 400,
                  fontSize: '0.95rem',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  '&:hover': {
                    bgcolor: 'rgba(255, 105, 180, 0.1)',
                    color: 'primary.main',
                    transform: 'translateY(-2px) scale(1.05)',
                    boxShadow: '0 4px 12px rgba(255, 105, 180, 0.2)'
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(255, 105, 180, 0.2), transparent)',
                    transition: 'left 0.5s',
                  },
                  '&:hover::before': {
                    left: '100%'
                  }
                }}>
                  <Icon sx={{
                    fontSize: 18,
                    color: color,
                    transition: 'transform 0.3s ease',
                    '&:hover': { transform: 'scale(1.2)' }
                  }} />
                  {label}
                </Box>
              </a>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}