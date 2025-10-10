'use client'

import { useState, useEffect } from 'react';
import { Container, Typography, Box, Link, Divider } from '@mui/material';
import { GitHub, LinkedIn, Email } from '@mui/icons-material';
import styles from '../app/page.module.css';
import { Contact, Profile } from '../types';

export default function Footer() {
  const [contact, setContact] = useState<Contact | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contactRes, profileRes] = await Promise.all([
          fetch('/api/portfolio/contact'),
          fetch('/api/portfolio/profile')
        ]);

        if (contactRes.ok) {
          const contactData = await contactRes.json();
          setContact(contactData.data);
        }

        if (profileRes.ok) {
          const profileData = await profileRes.json();
          setProfile(profileData.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <Box className={styles.cheerfulPattern} sx={{
      background: '#e3f2fd',
      backdropFilter: 'blur(12px)',
      borderTop: '2px solid rgba(255, 105, 180, 0.3)',
      py: { xs: 3, md: 4 },
      mt: 'auto',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 -4px 20px rgba(255, 105, 180, 0.1)'
    }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', py: 2 }}>
          <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 1 }}>
            {profile?.name || 'Khilda Maililhaq'}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, maxWidth: 600, mx: 'auto' }}>
            {profile?.about || 'Full-Stack Developer specializing in Ruby on Rails and React Js. Passionate about creating user-friendly interfaces and solving complex problems.'}
          </Typography>

          {/* Social Links */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mb: 2 }}>
            {contact?.github && (
              <Link
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: 'text.secondary',
                  transition: 'color 0.3s ease',
                  '&:hover': { color: 'grey.800' }
                }}
              >
                <GitHub sx={{ fontSize: 28 }} />
              </Link>
            )}
            {contact?.linkedin && (
              <Link
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: 'text.secondary',
                  transition: 'color 0.3s ease',
                  '&:hover': { color: 'info.main' }
                }}
              >
                <LinkedIn sx={{ fontSize: 28 }} />
              </Link>
            )}
            {contact?.email && (
              <Link
                href={`mailto:${contact.email}`}
                sx={{
                  color: 'text.secondary',
                  transition: 'color 0.3s ease',
                  '&:hover': { color: 'error.main' }
                }}
              >
                <Email sx={{ fontSize: 28 }} />
              </Link>
            )}
          </Box>

          {/* Quick Links */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4, mb: 2 }}>
            {[
              { href: '/', label: 'Home' },
              { href: '/projects', label: 'Projects' },
              { href: '/cv', label: 'CV' },
              { href: '/hire', label: 'Hire Me' }
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                sx={{
                  color: 'text.secondary',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                  '&:hover': { color: 'primary.main' }
                }}
              >
                {link.label}
              </Link>
            ))}
          </Box>
        </Box>

        <Divider sx={{ my: 2, borderColor: '#d1d9e0' }} />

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