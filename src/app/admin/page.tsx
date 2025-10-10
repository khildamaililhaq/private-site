'use client'

import { useState, useEffect } from 'react';
import { Container, Typography, Box, Card, CardContent, Button, TextField, Alert, Tabs, Tab } from '@mui/material';
import { Edit, Person, Photo, ContactMail, Code, School, Work, Folder, Lock, Email, PersonAdd } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { auth } from '../../lib/supabase';
import styles from '../page.module.css';

export default function Admin() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    // Check current authentication state
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    const result = await auth.getSession();
    if (result.success && 'data' in result && result.data?.user) {
      setIsAuthenticated(true);
      setUser(result.data.user);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const result = await auth.signIn(loginData.email, loginData.password);

    if (result.success) {
      setSuccess('Login successful!');
      if ('data' in result && result.data?.user) {
        setIsAuthenticated(true);
        setUser(result.data.user);
      }
    } else if ('error' in result) {
      setError(result.error || 'Login failed');
    }

    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (registerData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    const result = await auth.signUp(registerData.email, registerData.password);

    if (result.success) {
      setSuccess('Registration successful! Please check your email to confirm your account.');
      setTabValue(0); // Switch to login tab
    } else if ('error' in result) {
      setError(result.error || 'Registration failed');
    }

    setLoading(false);
  };

  const handleLogout = async () => {
    const result = await auth.signOut();
    if (result.success) {
      setIsAuthenticated(false);
      setUser(null);
      setLoginData({ email: '', password: '' });
      setRegisterData({ email: '', password: '', confirmPassword: '' });
    } else if ('error' in result) {
      setError(result.error || 'Logout failed');
    }
  };

  const adminSections = [
    {
      title: 'Profile',
      description: 'Manage personal information, photo, and basic details',
      icon: Person,
      path: '/admin/profile',
      color: 'primary.main'
    },
    {
      title: 'About',
      description: 'Edit about section content',
      icon: Edit,
      path: '/admin/about',
      color: 'secondary.main'
    },
    {
      title: 'Contact',
      description: 'Manage social media links and contact information',
      icon: ContactMail,
      path: '/admin/contact',
      color: 'success.main'
    },
    {
      title: 'Skills',
      description: 'Add, edit, or remove technical skills',
      icon: Code,
      path: '/admin/skills',
      color: 'info.main'
    },
    {
      title: 'Education',
      description: 'Manage educational background',
      icon: School,
      path: '/admin/education',
      color: 'warning.main'
    },
    {
      title: 'Experience',
      description: 'Update work experience and projects',
      icon: Work,
      path: '/admin/experience',
      color: 'error.main'
    },
    {
      title: 'Projects',
      description: 'Manage portfolio projects (commercial, hobby, personal)',
      icon: Folder,
      path: '/admin/projects',
      color: 'primary.main'
    }
  ];

  if (!isAuthenticated) {
    return (
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Lock sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
            Admin Access
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Sign in to access the portfolio management panel.
          </Typography>
        </Box>

        {(error || success) && (
          <Alert severity={error ? "error" : "success"} sx={{ mb: 3 }}>
            {error || success}
          </Alert>
        )}

        <Card>
          <CardContent sx={{ p: 0 }}>
            <Tabs
              value={tabValue}
              onChange={(_, newValue) => setTabValue(newValue)}
              variant="fullWidth"
              sx={{ borderBottom: 1, borderColor: 'divider' }}
            >
              <Tab icon={<Email />} label="Login" />
              <Tab icon={<PersonAdd />} label="Register" />
            </Tabs>

            <Box sx={{ p: 4 }}>
              {tabValue === 0 ? (
                // Login Form
                <form onSubmit={handleLogin}>
                  <Typography variant="h6" sx={{ mb: 3, textAlign: 'center' }}>
                    Sign In
                  </Typography>
                  <TextField
                    label="Email"
                    type="email"
                    value={loginData.email}
                    onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                    required
                    fullWidth
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    label="Password"
                    type="password"
                    value={loginData.password}
                    onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                    required
                    fullWidth
                    sx={{ mb: 3 }}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    sx={{ py: 1.5 }}
                  >
                    {loading ? 'Signing In...' : 'Sign In'}
                  </Button>
                </form>
              ) : (
                // Register Form
                <form onSubmit={handleRegister}>
                  <Typography variant="h6" sx={{ mb: 3, textAlign: 'center' }}>
                    Create Account
                  </Typography>
                  <TextField
                    label="Email"
                    type="email"
                    value={registerData.email}
                    onChange={(e) => setRegisterData(prev => ({ ...prev, email: e.target.value }))}
                    required
                    fullWidth
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    label="Password"
                    type="password"
                    value={registerData.password}
                    onChange={(e) => setRegisterData(prev => ({ ...prev, password: e.target.value }))}
                    required
                    fullWidth
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    label="Confirm Password"
                    type="password"
                    value={registerData.confirmPassword}
                    onChange={(e) => setRegisterData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    required
                    fullWidth
                    sx={{ mb: 3 }}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    sx={{ py: 1.5 }}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </form>
              )}
            </Box>
          </CardContent>
        </Card>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h4" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
            Admin Dashboard
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 1 }}>
            Manage your portfolio content and settings
          </Typography>
          {user && (
            <Typography variant="body2" sx={{ color: 'text.disabled' }}>
              Signed in as: {user.email}
            </Typography>
          )}
        </Box>
        <Button
          variant="outlined"
          color="error"
          onClick={handleLogout}
          startIcon={<Lock />}
        >
          Sign Out
        </Button>
      </Box>

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)'
        },
        gap: 3
      }}>
        {adminSections.map((section) => {
          const IconComponent = section.icon;
          return (
            <Card
              key={section.path}
              className={`${styles.interactiveGlow} ${styles.cardHover}`}
              sx={{
                height: '100%',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                }
              }}
              onClick={() => router.push(section.path)}
            >
              <CardContent sx={{ p: 3, textAlign: 'center' }}>
                <Box sx={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  bgcolor: section.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2
                }}>
                  <IconComponent sx={{ fontSize: 30, color: 'white' }} />
                </Box>
                <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 1 }}>
                  {section.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  {section.description}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  sx={{
                    borderColor: section.color,
                    color: section.color,
                    '&:hover': {
                      bgcolor: section.color,
                      color: 'white'
                    }
                  }}
                >
                  Manage
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Container>
  );
}