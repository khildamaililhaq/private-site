'use client'

import { useState, useEffect } from 'react';
import { Container, Typography, Box, TextField, Button, Alert, Card, CardContent } from '@mui/material';
import { Save, ArrowBack } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { Profile } from '../../../types';
import AuthGuard from '../../../components/AuthGuard';

export default function AdminProfile() {
  return (
    <AuthGuard>
      <AdminProfileContent />
    </AuthGuard>
  );
}

function AdminProfileContent() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>({
    id: 'profile-1',
    name: '',
    title: '',
    photoUrl: '',
    about: '',
    location: '',
    email: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch current profile data
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/portfolio/profile');
      const result = await response.json();

      if (result.success) {
        setProfile(result.data);
      } else {
        setError('Failed to load profile data');
      }
    } catch (err) {
      setError('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/portfolio/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profile),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess('Profile updated successfully!');
      } else {
        setError(result.error || 'Failed to update profile');
      }
    } catch (err) {
      setError('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field: keyof Profile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => router.push('/admin')}
          variant="outlined"
        >
          Back to Admin
        </Button>
        <Typography variant="h4" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
          Edit Profile
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      <Card>
        <CardContent sx={{ p: 4 }}>
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField
                label="Full Name"
                value={profile.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
                fullWidth
              />

              <TextField
                label="Professional Title"
                value={profile.title}
                onChange={(e) => handleChange('title', e.target.value)}
                required
                fullWidth
                placeholder="e.g., Full-Stack Developer"
              />

              <TextField
                label="Profile Photo URL"
                value={profile.photoUrl}
                onChange={(e) => handleChange('photoUrl', e.target.value)}
                fullWidth
                placeholder="https://example.com/photo.jpg"
              />

              <TextField
                label="Location"
                value={profile.location}
                onChange={(e) => handleChange('location', e.target.value)}
                fullWidth
                placeholder="e.g., Jakarta, Indonesia"
              />

              <TextField
                label="Email"
                type="email"
                value={profile.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
                fullWidth
              />

              <TextField
                label="About"
                value={profile.about}
                onChange={(e) => handleChange('about', e.target.value)}
                multiline
                rows={4}
                fullWidth
                placeholder="Tell visitors about yourself..."
              />

              <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Save />}
                  disabled={saving}
                  sx={{ minWidth: 120 }}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </Box>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Container>
  );
}