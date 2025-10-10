'use client'

import { useEffect, useState } from 'react';
import { Container, Typography, Box, Card, CardContent, TextField } from '@mui/material';
import { Email, Phone, LocationOn, Send } from '@mui/icons-material';
import styles from '../page.module.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CustomButton from '../../components/CustomButton';
import AnimatedBackground from '../../components/AnimatedBackground';
import { Contact, Profile } from '../../types';

export default function Hire() {
  const [contact, setContact] = useState<Contact | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Khilda Maililhaq - Hire";
  }, []);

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
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  return (
    <>
      <Header activeTab="hire" />

      <AnimatedBackground variant="default">
        <Box sx={{ py: 4 }}>
          <Container maxWidth="lg">
            <Box className={styles.pageEnter} sx={{ textAlign: 'center', mb: 6 }}>
              <Typography variant="h3" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
                Let&apos;s Work Together
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto' }}>
                I&apos;m always interested in new opportunities and exciting projects.
                Let&apos;s discuss how we can bring your ideas to life!
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', gap: 4 }}>
              {/* Contact Information */}
              <Box sx={{ flex: 1 }}>
                <Card className={`${styles.interactiveGlow} ${styles.cardHover} ${styles.cardScaleIn}`} sx={{ bgcolor: '#f6f8fa', border: '1px solid #d1d9e0', borderRadius: 2, mb: 4, position: 'relative', transition: 'all 0.3s ease' }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3 }}>
                      Get In Touch
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Email sx={{ color: 'primary.main', fontSize: 24 }} />
                      <Box>
                        <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                          Email
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                          {loading ? 'Loading...' : contact?.email || 'Not available'}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <Phone sx={{ color: 'primary.main', fontSize: 24 }} />
                      <Box>
                        <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                          Phone
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                          {loading ? 'Loading...' : contact?.whatsapp || 'Not available'}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                      <LocationOn sx={{ color: 'primary.main', fontSize: 24 }} />
                      <Box>
                        <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                          Location
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                          {loading ? 'Loading...' : profile?.location || 'Not available'}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>

                <Card className={`${styles.interactiveGlow} ${styles.cardHover} ${styles.cardScaleIn}`} sx={{ bgcolor: '#f6f8fa', border: '1px solid #d1d9e0', borderRadius: 2, position: 'relative', transition: 'all 0.3s ease', animationDelay: '0.2s' }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3 }}>
                      Why Work With Me?
                    </Typography>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                        ✅ 5+ years of experience in full-stack development
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                        ✅ Expertise in Ruby on Rails and React Js
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                        ✅ Strong problem-solving and communication skills
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                        ✅ Experience with modern development practices
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        ✅ Passionate about clean, maintainable code
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Box>

              {/* Contact Form */}
              <Box sx={{ flex: 1 }}>
                <Card className={`${styles.interactiveGlow} ${styles.cardHover} ${styles.cardScaleIn}`} sx={{ bgcolor: '#f6f8fa', border: '1px solid #d1d9e0', borderRadius: 2, position: 'relative', transition: 'all 0.3s ease', animationDelay: '0.2s' }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 3 }}>
                      Send Me a Message
                    </Typography>

                    <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      <TextField
                        label="Your Name"
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: 'text.secondary',
                            '& fieldset': { borderColor: '#30363d' },
                            '&:hover fieldset': { borderColor: 'primary.main' },
                            '&.Mui-focused fieldset': { borderColor: 'primary.main' }
                          },
                          '& .MuiInputLabel-root': { color: 'text.disabled' }
                        }}
                      />

                      <TextField
                        label="Your Email"
                        variant="outlined"
                        type="email"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: 'text.secondary',
                            '& fieldset': { borderColor: '#30363d' },
                            '&:hover fieldset': { borderColor: 'primary.main' },
                            '&.Mui-focused fieldset': { borderColor: 'primary.main' }
                          },
                          '& .MuiInputLabel-root': { color: 'text.disabled' }
                        }}
                      />

                      <TextField
                        label="Subject"
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: 'text.secondary',
                            '& fieldset': { borderColor: '#30363d' },
                            '&:hover fieldset': { borderColor: 'primary.main' },
                            '&.Mui-focused fieldset': { borderColor: 'primary.main' }
                          },
                          '& .MuiInputLabel-root': { color: 'text.disabled' }
                        }}
                      />

                      <TextField
                        label="Message"
                        variant="outlined"
                        multiline
                        rows={4}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: 'text.secondary',
                            '& fieldset': { borderColor: '#30363d' },
                            '&:hover fieldset': { borderColor: 'primary.main' },
                            '&.Mui-focused fieldset': { borderColor: 'primary.main' }
                          },
                          '& .MuiInputLabel-root': { color: 'text.disabled' }
                        }}
                      />

                      <CustomButton
                        buttonType="liquid"
                        size="large"
                        sx={{
                          bgcolor: 'success.main',
                          color: 'white',
                          '&:hover': { bgcolor: 'success.dark' },
                          mt: 2
                        }}
                        startIcon={<Send />}
                      >
                        Send Message
                      </CustomButton>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            </Box>
          </Container>
        </Box>
      </AnimatedBackground>

      <Footer />
    </>
  );
}