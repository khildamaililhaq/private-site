'use client'

import { useEffect } from 'react';
import { Container, Typography, Box, Card, CardContent, Button } from '@mui/material';
import { Code, Launch } from '@mui/icons-material';
import styles from '../page.module.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProjectCard from '../../components/ProjectCard';
import AnimatedBackground from '../../components/AnimatedBackground';

export default function Projects() {
  useEffect(() => {
    document.title = "Khilda Maililhaq - Projects";
  }, []);
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with payment integration and admin dashboard built with Ruby on Rails and React Js.',
      technologies: ['Ruby', 'JavaScript', 'PostgreSQL', 'Stripe'],
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool with real-time updates and team features using React Js and Node.js.',
      technologies: ['JavaScript', 'Node.js', 'Socket.io', 'MongoDB'],
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      title: 'API Gateway Service',
      description: 'A scalable API gateway service built with Ruby on Rails, handling authentication and rate limiting.',
      technologies: ['Ruby', 'Rails', 'Redis', 'JWT'],
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'A responsive portfolio website built with Next.js and Material-UI, featuring dark mode and smooth animations.',
      technologies: ['TypeScript', 'Next.js', 'Material-UI', 'CSS'],
      githubUrl: '#',
      liveUrl: '#'
    }
  ];

  return (
    <>
      <Header activeTab="projects" />

      <AnimatedBackground
        variant="minimal"
        lottieAnimation={{
          url: '/rocket.json', // Your local rocket animation
          opacity: 0.03,
          speed: 0.8
        }}
      >
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Box className={styles.pageEnter} sx={{ mb: 4 }}>
            <Typography variant="h4" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
              My Projects
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              A showcase of my recent work and contributions
            </Typography>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: 3 }}>
            {projects.map((project, index) => (
              <Box key={index} sx={{ animationDelay: `${index * 0.2}s` }} className={styles.cardScaleIn}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  technologies={project.technologies}
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                />
              </Box>
            ))}
          </Box>
        </Container>
      </AnimatedBackground>

      <Footer />
    </>
  );
}