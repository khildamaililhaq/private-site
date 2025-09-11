'use client'

import { Box } from '@mui/material';
import styles from '../app/page.module.css';

interface SkillTagProps {
  skill: string;
  variant?: 'default' | 'magnetic' | 'stagger';
  delay?: number;
}

export default function SkillTag({ skill, variant = 'default', delay }: SkillTagProps) {
  const getTagClasses = () => {
    const classes = [];

    if (variant === 'magnetic') {
      classes.push(styles.magneticHover);
    }

    if (variant === 'stagger') {
      classes.push(styles.staggerAnimation);
    }

    return classes.join(' ');
  };

  return (
    <Box
      className={getTagClasses()}
      sx={{
        bgcolor: '#f6f8fa',
        color: 'text.primary',
        px: 2,
        py: 1,
        borderRadius: 2,
        fontSize: '0.875rem',
        border: '1px solid #d1d9e0',
        transition: 'all 0.3s ease',
        animationDelay: delay ? `${delay}s` : '0s',
        '&:hover': {
          bgcolor: 'primary.main',
          color: 'white',
          transform: variant === 'magnetic' ? 'scale(1.05) rotate(1deg)' : 'none'
        }
      }}
    >
      {skill}
    </Box>
  );
}