'use client'

import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { Build, DragIndicator, IntegrationInstructions } from '@mui/icons-material';
import styles from './page.module.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SkillTag from '../components/SkillTag';
import ProjectCard from '../components/ProjectCard';
import CustomButton from '../components/CustomButton';
import AnimatedBackground from '../components/AnimatedBackground';

export default function Home() {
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
                  As an experienced Full-Stack Developer, I specialize in Ruby on Rails and React Js, with a passion for building scalable web applications.
                  I love creating user-friendly interfaces and solving complex problems through clean, efficient code.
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
                  {[
                    'Ruby on Rails', 'React Js', 'JavaScript', 'TypeScript', 'PostgreSQL',
                    'Node.js', 'Git', 'Docker', 'AWS', 'REST APIs', 'GraphQL'
                  ].map((skill, index) => (
                    <Box key={skill} sx={{ animationDelay: `${index * 0.1}s` }}>
                      <SkillTag
                        skill={skill}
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
                  <Box sx={{ animationDelay: '0.2s' }}>
                    <ProjectCard
                      title="E-Commerce Platform"
                      description="A full-stack e-commerce solution with payment integration and admin dashboard built with Ruby on Rails and React Js."
                      technologies={['Ruby', 'JavaScript', 'PostgreSQL', 'Stripe']}
                    />
                  </Box>
                  <Box sx={{ animationDelay: '0.4s' }}>
                    <ProjectCard
                      title="Task Management App"
                      description="A collaborative task management tool with real-time updates and team features using React Js and Node.js."
                      technologies={['JavaScript', 'Node.js', 'Socket.io', 'MongoDB']}
                    />
                  </Box>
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
