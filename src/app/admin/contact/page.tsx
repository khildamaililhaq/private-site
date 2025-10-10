'use client'

import { useState, useEffect } from 'react';
import { Container, Typography, Box, TextField, Button, Alert, Card, CardContent } from '@mui/material';
import { Save, ArrowBack } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { Contact } from '../../../types';

export default function AdminContact() {
  const router = useRouter();
  const [contact, setContact] = useState<Contact>({
    id: 'contact-1',
    email: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch current contact data
  useEffect(() => {
    fetchContact();
  }, []);

  const fetchContact = async () => {
    try {
      const response = await fetch('/api/portfolio/contact');
      const result = await response.json();

      if (result.success) {
        setContact(result.data);
      } else {
        setError('Failed to load contact data');
      }
    } catch (err) {
      setError('Failed to load contact data');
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
      const response = await fetch('/api/portfolio/contact', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contact),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess('Contact information updated successfully!');
      } else {
        setError(result.error || 'Failed to update contact information');
      }
    } catch (err) {
      setError('Failed to update contact information');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field: keyof Contact, value: string) => {
    setContact(prev => ({ ...prev, [field]: value }));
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
          Edit Contact Information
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
              <Typography variant="h6" sx={{ color: 'text.primary', mb: 2 }}>
                Social Media Links
              </Typography>

              <TextField
                label="LinkedIn Profile URL"
                value={contact.linkedin || ''}
                onChange={(e) => handleChange('linkedin', e.target.value)}
                fullWidth
                placeholder="https://linkedin.com/in/yourprofile"
              />

              <TextField
                label="GitHub Profile URL"
                value={contact.github || ''}
                onChange={(e) => handleChange('github', e.target.value)}
                fullWidth
                placeholder="https://github.com/yourusername"
              />

              <TextField
                label="Facebook Profile URL"
                value={contact.facebook || ''}
                onChange={(e) => handleChange('facebook', e.target.value)}
                fullWidth
                placeholder="https://facebook.com/yourprofile"
              />

              <TextField
                label="Instagram Profile URL"
                value={contact.instagram || ''}
                onChange={(e) => handleChange('instagram', e.target.value)}
                fullWidth
                placeholder="https://instagram.com/yourusername"
              />

              <TextField
                label="WhatsApp Number"
                value={contact.whatsapp || ''}
                onChange={(e) => handleChange('whatsapp', e.target.value)}
                fullWidth
                placeholder="+1234567890"
              />

              <Typography variant="h6" sx={{ color: 'text.primary', mb: 2, mt: 2 }}>
                Contact Details
              </Typography>

              <TextField
                label="Email Address"
                type="email"
                value={contact.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
                fullWidth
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