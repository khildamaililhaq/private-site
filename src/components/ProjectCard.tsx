'use client'

import { Card, CardContent, Typography, Box, Button } from '@mui/material';
import { Code, Launch } from '@mui/icons-material';
import styles from '../app/page.module.css';
import CustomButton from './CustomButton';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export default function ProjectCard({ title, description, technologies, githubUrl, liveUrl }: ProjectCardProps) {
  return (
    <Card className={styles.creativeCard} sx={{
      bgcolor: '#f6f8fa',
      border: '1px solid #d1d9e0',
      borderRadius: 2,
      position: 'relative',
      overflow: 'hidden'
    }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ color: 'primary.main', mb: 2 }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
          {description}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
          {technologies.map((tech) => (
            <Box
              key={tech}
              sx={{
                bgcolor: tech.includes('Ruby') ? 'success.main' :
                        tech.includes('JavaScript') || tech.includes('React') ? 'info.main' :
                        tech.includes('TypeScript') ? 'primary.main' : '#d1d9e0',
                color: tech.includes('Ruby') || tech.includes('JavaScript') || tech.includes('React') || tech.includes('TypeScript') ? 'white' : 'text.primary',
                px: 2,
                py: 0.5,
                borderRadius: 1,
                fontSize: '0.75rem'
              }}
            >
              {tech}
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            className={styles.neonGlow}
            variant="outlined"
            size="small"
            sx={{
              color: 'primary.main',
              borderColor: '#d1d9e0',
              '&:hover': { borderColor: 'primary.main', bgcolor: '#e1e4e8' }
            }}
            startIcon={<Code />}
            onClick={() => githubUrl && window.open(githubUrl, '_blank')}
          >
            Code
          </Button>
          <Button
            className={styles.neonGlow}
            variant="outlined"
            size="small"
            sx={{
              color: 'primary.main',
              borderColor: '#d1d9e0',
              '&:hover': { borderColor: 'primary.main', bgcolor: '#e1e4e8' }
            }}
            startIcon={<Launch />}
            onClick={() => liveUrl && window.open(liveUrl, '_blank')}
          >
            Live Demo
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}