'use client'

import { useState, useEffect } from 'react';
import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { Build, DragIndicator, IntegrationInstructions } from '@mui/icons-material';
import styles from './page.module.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SkillTag from '../components/SkillTag';
import ProjectCard from '../components/ProjectCard';
import CustomButton from '../components/CustomButton';
import AnimatedBackground from '../components/AnimatedBackground';
import { PortfolioData, Profile, Skill, Project } from '../types';

export default function Home() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolioData();
    document.title = "Khilda Maililhaq - Home";
  }, []);

  const fetchPortfolioData = async () => {
    try {
      const response = await fetch('/api/portfolio');
      const result = await response.json();

      if (result.success) {
        setPortfolioData(result.data);
      }
    } catch (error) {
      console.error('Error fetching portfolio data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !portfolioData) {
    return (
      <>
        <Header activeTab="home" />
        <AnimatedBackground variant="default">
          <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
            <Typography>Loading...</Typography>
          </Container>
        </AnimatedBackground>
        <Footer />
      </>
    );
  }

  const { profile, skills, projects } = portfolioData;
  return (
    <>
      <Header activeTab="home" />

      <AnimatedBackground variant="default">
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Box sx={{ display: 'flex', gap: 4 }}>
            {/* Main Content */}
            <Box className={`${styles.pageEnter} ${styles.fadeInUp}`} sx={{ flex: 1 }}>
              {/* About Section */}
              <Box className={`${styles.contentSlideIn} ${styles.interactiveGlow} ${styles.cardHover}`} sx={{
                mb: 6,
                bgcolor: '#f6f8fa',
                p: 4,
                borderRadius: 2,
                border: '1px solid #d1d9e0',
                position: 'relative',
                transition: 'all 0.3s ease'
              }}>
                <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    color: 'white',
                    fontWeight: 'bold'
                  }}>
                    👋
                  </Box>
                  About
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                  {profile.about}
                </Typography>
              </Box>

              {/* Skills Section */}
              <Box className={`${styles.cardScaleIn} ${styles.interactiveGlow} ${styles.cardHover}`} sx={{
                mb: 6,
                bgcolor: '#f6f8fa',
                p: 4,
                borderRadius: 2,
                border: '1px solid #d1d9e0',
                position: 'relative'
              }}>
                <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    bgcolor: 'secondary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px'
                  }}>
                    ⚡
                  </Box>
                  Skills & Technologies
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  {skills.map((skill, index) => (
                    <Box key={skill.id} sx={{ animationDelay: `${index * 0.1}s` }}>
                      <SkillTag
                        skill={skill.name}
                        variant="magnetic"
                      />
                    </Box>
                  ))}
                </Box>
              </Box>

              {/* Pinned Projects Section */}
              <Box className={`${styles.pageEnter} ${styles.fadeInUp}`} sx={{ mb: 6 }}>
                <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    bgcolor: 'success.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px'
                  }}>
                    🚀
                  </Box>
                  Pinned Projects
                </Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: 3 }}>
                  {projects.filter(project => project.featured).slice(0, 2).map((project, index) => (
                    <Box key={project.id} sx={{ animationDelay: `${(index + 1) * 0.2}s` }}>
                      <ProjectCard
                        title={project.title}
                        description={project.description}
                        technologies={project.technologies}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>

            {/* Sidebar */}
            <Box className={`${styles.sidebarSlideIn} ${styles.slideInRight}`} sx={{ width: 300 }}>
              <Box className={`${styles.interactiveGlow} ${styles.cardHover}`} sx={{
                bgcolor: '#f6f8fa',
                p: 4,
                borderRadius: 2,
                border: '1px solid #d1d9e0',
                mb: 4,
                position: 'relative'
              }}>
                <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    bgcolor: 'info.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px'
                  }}>
                    💬
                  </Box>
                  Contact
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                  Interested in working together? Let&apos;s connect!
                </Typography>
                <CustomButton
                  buttonType="liquid"
                  sx={{
                    bgcolor: 'success.main',
                    '&:hover': { bgcolor: 'success.dark' },
                    width: '100%',
                    color: 'white',
                    animation: 'pulse 3s ease-in-out infinite'
                  }}
                >
                  Hire Me
                </CustomButton>
              </Box>

              {/* Stats Section */}
              <Box className={styles.bounceIn} sx={{
                bgcolor: '#f6f8fa',
                p: 4,
                borderRadius: 2,
                border: '1px solid #d1d9e0',
                animationDelay: '0.5s'
              }}>
                <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3 }}>
                  Quick Stats
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Projects</Typography>
                    <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 'bold' }}>15+</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Experience</Typography>
                    <Typography variant="h6" sx={{ color: 'secondary.main', fontWeight: 'bold' }}>5+ Years</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>Technologies</Typography>
                    <Typography variant="h6" sx={{ color: 'success.main', fontWeight: 'bold' }}>10+</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </AnimatedBackground>

      <Footer />
    </>
  );
}
