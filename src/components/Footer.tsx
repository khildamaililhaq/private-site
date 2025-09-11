'use client'

import { Container, Typography, Box, Link, Divider } from '@mui/material';
import { GitHub, LinkedIn, Email, Phone, LocationOn, Home, Work, Description, BusinessCenter } from '@mui/icons-material';
import styles from '../app/page.module.css';

export default function Footer() {
  return (
    <Box className={styles.cheerfulPattern} sx={{
      background: 'linear-gradient(135deg, rgba(255, 235, 170, 0.7) 0%, rgba(250, 176, 160, 0.7) 50%, rgba(162, 155, 254, 0.7) 100%)',
      borderTop: '2px solid rgba(255, 105, 180, 0.3)',
      py: 6,
      mt: 'auto',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Elements */}
      <Box className={styles.decorativeCircle} sx={{
        width: 80,
        height: 80,
        top: '10%',
        left: '5%',
        animationDelay: '0s',
        opacity: 0.3
      }} />
      <Box className={styles.decorativeHeart} sx={{
        width: 50,
        height: 50,
        top: '60%',
        right: '8%',
        animationDelay: '1.5s',
        opacity: 0.3
      }} />
      <Box className={styles.decorativeStar} sx={{
        width: 40,
        height: 40,
        bottom: '20%',
        left: '15%',
        animationDelay: '3s',
        opacity: 0.3
      }} />
      <Box className={styles.decorativeSquare} sx={{
        width: 60,
        height: 60,
        top: '30%',
        right: '20%',
        animationDelay: '2s',
        opacity: 0.3
      }} />
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
          {/* Brand Section */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
              Khilda Maililhaq
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.6 }}>
              Full-Stack Developer specializing in Ruby on Rails and React Js.
              Passionate about creating user-friendly interfaces and solving complex problems.
            </Typography>

            {/* Social Links */}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: 'text.secondary',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    color: '#333',
                    transform: 'translateY(-3px) scale(1.1)',
                    textShadow: '0 2px 8px rgba(51, 51, 51, 0.3)'
                  }
                }}
              >
                <GitHub sx={{ fontSize: 28, animation: 'float 3s ease-in-out infinite' }} />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: 'text.secondary',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    color: '#0077b5',
                    transform: 'translateY(-3px) scale(1.1)',
                    textShadow: '0 2px 8px rgba(0, 119, 181, 0.3)'
                  }
                }}
              >
                <LinkedIn sx={{ fontSize: 28, animation: 'float 3.5s ease-in-out infinite' }} />
              </Link>
              <Link
                href="mailto:khilda@example.com"
                sx={{
                  color: 'text.secondary',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    color: '#ea4335',
                    transform: 'translateY(-3px) scale(1.1)',
                    textShadow: '0 2px 8px rgba(234, 67, 53, 0.3)'
                  }
                }}
              >
                <Email sx={{ fontSize: 28, animation: 'float 4s ease-in-out infinite' }} />
              </Link>
            </Box>
          </Box>

          {/* Quick Links */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                { href: '/', label: 'Home', icon: Home },
                { href: '/projects', label: 'Projects', icon: Work },
                { href: '/cv', label: 'CV', icon: Description },
                { href: '/hire', label: 'Hire Me', icon: BusinessCenter }
              ].map((link, index) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    sx={{
                      color: 'text.secondary',
                      textDecoration: 'none',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      position: 'relative',
                      animation: `fadeInUp 0.6s ease-out`,
                      animationDelay: `${index * 0.1}s`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      '&:hover': {
                        color: 'primary.main',
                        transform: 'translateX(5px)',
                        textShadow: '0 2px 8px rgba(25, 118, 210, 0.3)'
                      },
                      '&::before': {
                        content: '"✨"',
                        position: 'absolute',
                        left: '-20px',
                        opacity: 0,
                        transition: 'opacity 0.3s ease'
                      },
                      '&:hover::before': {
                        opacity: 1
                      }
                    }}
                  >
                    <Icon sx={{
                      fontSize: 16,
                      transition: 'transform 0.3s ease',
                      '&:hover': { transform: 'scale(1.2)' }
                    }} />
                    {link.label}
                  </Link>
                );
              })}
            </Box>
          </Box>

          {/* Contact Info */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
              Contact Info
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email sx={{ color: 'primary.main', fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  khilda@example.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone sx={{ color: 'primary.main', fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  +62 xxx xxxx xxxx
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOn sx={{ color: 'primary.main', fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Indonesia
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Technologies */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
              Technologies
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {['Ruby on Rails', 'React Js', 'JavaScript', 'TypeScript', 'PostgreSQL', 'Node.js'].map((tech, index) => (
                <Box
                  key={tech}
                  sx={{
                    background: tech.includes('Ruby') ? 'linear-gradient(45deg, #ff6b6b, #ee5a24)' :
                               tech.includes('React') ? 'linear-gradient(45deg, #61dafb, #21a3c4)' :
                               tech.includes('JavaScript') ? 'linear-gradient(45deg, #f7df1e, #f39c12)' :
                               tech.includes('TypeScript') ? 'linear-gradient(45deg, #3178c6, #235a97)' :
                               tech.includes('PostgreSQL') ? 'linear-gradient(45deg, #336791, #2c5f2d)' :
                               'linear-gradient(45deg, #68c847, #4a90e2)',
                    color: 'white',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 2,
                    fontSize: '0.7rem',
                    fontWeight: 'medium',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'pointer',
                    animation: `bounce 2s ease-in-out infinite`,
                    animationDelay: `${index * 0.2}s`,
                    '&:hover': {
                      transform: 'translateY(-2px) scale(1.05)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                    }
                  }}
                >
                  {tech}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: 4, borderColor: '#d1d9e0' }} />

        {/* Bottom Section */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: 'text.disabled' }}>
            © 2024 Khilda Maililhaq. All rights reserved.
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.disabled' }}>
            Built with ❤️ using Next.js and Material-UI
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}