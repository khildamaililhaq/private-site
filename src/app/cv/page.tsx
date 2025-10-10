'use client'

import { useEffect } from 'react';
import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { School, Work } from '@mui/icons-material';
import styles from '../page.module.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SkillTag from '../../components/SkillTag';
import AnimatedBackground from '../../components/AnimatedBackground';

export default function CV() {
  useEffect(() => {
    document.title = "Khilda Maililhaq - CV";
  }, []);
  return (
    <>
      <Header activeTab="cv" />

      <AnimatedBackground variant="dense">
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Box sx={{ display: 'flex', gap: 4 }}>
            {/* Main Content */}
            <Box className={styles.pageEnter} sx={{ flex: 1 }}>
              {/* Education Section */}
              <Box className={`${styles.glassEffect} ${styles.interactiveGlow} ${styles.cardHover} ${styles.cardScaleIn}`} sx={{ mb: 6, bgcolor: '#f6f8fa', p: 4, borderRadius: 2, border: '1px solid #d1d9e0', position: 'relative', transition: 'all 0.3s ease' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                  <School className={styles.pulse} sx={{ color: 'primary.main', fontSize: 28 }} />
                  <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
                    Education
                  </Typography>
                </Box>

                {/* Timeline Container */}
                <Box sx={{ position: 'relative', pl: 3 }}>
                  {/* Timeline Line */}
                  <Box sx={{
                    position: 'absolute',
                    left: 15,
                    top: 0,
                    bottom: 0,
                    width: 2,
                    bgcolor: 'primary.main',
                    borderRadius: 1
                  }} />

                  {/* Timeline Items - Latest First */}
                  <Box sx={{ mb: 4, position: 'relative' }}>
                    <Box sx={{
                      position: 'absolute',
                      left: -23,
                      top: 6,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                      border: '3px solid #f6f8fa',
                      zIndex: 1
                    }} />
                    <Box sx={{ ml: 2 }}>
                      <Typography variant="h6" sx={{ color: 'text.primary', mb: 1, fontWeight: 'bold' }}>
                        Telkom University
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'primary.main', mb: 1, fontWeight: 'medium' }}>
                        2012 - 2018
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Bachelor&apos;s Degree in Computer Science
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ position: 'relative' }}>
                    <Box sx={{
                      position: 'absolute',
                      left: -23,
                      top: 6,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      bgcolor: 'secondary.main',
                      border: '3px solid #f6f8fa',
                      zIndex: 1
                    }} />
                    <Box sx={{ ml: 2 }}>
                      <Typography variant="h6" sx={{ color: 'text.primary', mb: 1, fontWeight: 'bold' }}>
                        SMAN 1 Tegal
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'secondary.main', mb: 1, fontWeight: 'medium' }}>
                        2009 - 2012
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        High School Diploma
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>

              {/* Work History Section */}
              <Box className={`${styles.glassEffect} ${styles.interactiveGlow} ${styles.cardHover} ${styles.cardScaleIn}`} sx={{ mb: 6, bgcolor: '#f6f8fa', p: 4, borderRadius: 2, border: '1px solid #d1d9e0', position: 'relative', transition: 'all 0.3s ease', animationDelay: '0.2s' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                  <Work className={styles.pulse} sx={{ color: 'primary.main', fontSize: 28 }} />
                  <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
                    Work History
                  </Typography>
                </Box>

                {/* Timeline Container */}
                <Box sx={{ position: 'relative', pl: 3 }}>
                  {/* Timeline Line */}
                  <Box sx={{
                    position: 'absolute',
                    left: 15,
                    top: 0,
                    bottom: 0,
                    width: 2,
                    bgcolor: 'success.main',
                    borderRadius: 1
                  }} />

                  {/* Timeline Items - Latest First */}
                  <Box sx={{ mb: 4, position: 'relative' }}>
                    <Box sx={{
                      position: 'absolute',
                      left: -23,
                      top: 6,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      bgcolor: 'success.main',
                      border: '3px solid #f6f8fa',
                      zIndex: 1
                    }} />
                    <Box sx={{ ml: 2 }}>
                      <Typography variant="h6" sx={{ color: 'text.primary', mb: 1, fontWeight: 'bold' }}>
                        Ekacita Citramadyapada
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'success.main', mb: 1, fontWeight: 'medium' }}>
                        November 2021 - Present
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Senior Full-Stack Developer
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mb: 4, position: 'relative' }}>
                    <Box sx={{
                      position: 'absolute',
                      left: -23,
                      top: 6,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      bgcolor: 'info.main',
                      border: '3px solid #f6f8fa',
                      zIndex: 1
                    }} />
                    <Box sx={{ ml: 2 }}>
                      <Typography variant="h6" sx={{ color: 'text.primary', mb: 1, fontWeight: 'bold' }}>
                        Doterb Solution
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'info.main', mb: 1, fontWeight: 'medium' }}>
                        March 2020 - November 2021
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Full-Stack Developer
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ position: 'relative' }}>
                    <Box sx={{
                      position: 'absolute',
                      left: -23,
                      top: 6,
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      bgcolor: 'warning.main',
                      border: '3px solid #f6f8fa',
                      zIndex: 1
                    }} />
                    <Box sx={{ ml: 2 }}>
                      <Typography variant="h6" sx={{ color: 'text.primary', mb: 1, fontWeight: 'bold' }}>
                        Rapitama Intetech Buana
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'warning.main', mb: 1, fontWeight: 'medium' }}>
                        August 2018 - November 2019
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Software Developer
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>

              {/* Skills Summary */}
              <Box className={`${styles.glassEffect} ${styles.interactiveGlow} ${styles.cardHover} ${styles.cardScaleIn}`} sx={{ mb: 6, bgcolor: '#f6f8fa', p: 4, borderRadius: 2, border: '1px solid #d1d9e0', position: 'relative', transition: 'all 0.3s ease', animationDelay: '0.4s' }}>
                <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3 }}>
                  Technical Skills
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  {[
                    'Ruby on Rails', 'React Js', 'JavaScript', 'TypeScript', 'PostgreSQL',
                    'Node.js', 'Git', 'Docker', 'AWS', 'REST APIs', 'GraphQL', 'HTML/CSS'
                  ].map((skill, index) => (
                    <SkillTag
                      key={skill}
                      skill={skill}
                      variant="stagger"
                      delay={index * 0.1}
                    />
                  ))}
                </Box>
              </Box>
            </Box>

            {/* Sidebar */}
            <Box className={styles.sidebarSlideIn} sx={{ width: 300 }}>
              <Box className={`${styles.interactiveGlow} ${styles.cardHover} ${styles.bounceIn}`} sx={{ bgcolor: '#f6f8fa', p: 4, borderRadius: 2, border: '1px solid #d1d9e0', mb: 4, position: 'relative', transition: 'all 0.3s ease', animationDelay: '0.5s' }}>
                <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3 }}>
                  Contact Information
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  📧 Email: khilda@example.com
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  📱 Phone: +62 xxx xxxx xxxx
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                  📍 Location: Indonesia
                </Typography>
                <Box sx={{
                  bgcolor: 'success.main',
                  color: 'white',
                  px: 3,
                  py: 2,
                  borderRadius: 2,
                  textAlign: 'center',
                  cursor: 'pointer',
                  '&:hover': { bgcolor: 'success.dark' }
                }}>
                  Download CV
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