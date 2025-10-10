'use client'

import { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Button, Alert, Card, CardContent,
  TextField, IconButton, Dialog, DialogTitle, DialogContent,
  DialogActions, Chip
} from '@mui/material';
import { Add, Edit, Delete, ArrowBack, Save, Work } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { Experience } from '../../../types';

export default function AdminExperience() {
  const router = useRouter();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [formData, setFormData] = useState<{
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    technologies: string[];
    location: string;
  }>({
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    description: '',
    technologies: [],
    location: ''
  });

  // Fetch experiences data
  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const response = await fetch('/api/portfolio/experience');
      const result = await response.json();

      if (result.success) {
        setExperiences(result.data);
      } else {
        setError('Failed to load experiences data');
      }
    } catch (err) {
      setError('Failed to load experiences data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (exp?: Experience) => {
    if (exp) {
      setEditingExperience(exp);
      setFormData({
        company: exp.company,
        position: exp.position,
        startDate: exp.startDate,
        endDate: exp.endDate || '',
        description: exp.description,
        technologies: exp.technologies || [],
        location: exp.location || ''
      });
    } else {
      setEditingExperience(null);
      setFormData({
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: '',
        technologies: [],
        location: ''
      });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingExperience(null);
    setFormData({
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      technologies: [],
      location: ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const method = editingExperience ? 'PUT' : 'POST';
      const url = editingExperience
        ? `/api/portfolio/experience/${editingExperience.id}`
        : '/api/portfolio/experience';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess(editingExperience ? 'Experience updated successfully!' : 'Experience added successfully!');
        fetchExperiences();
        handleCloseDialog();
      } else {
        setError(result.error || 'Failed to save experience');
      }
    } catch (err) {
      setError('Failed to save experience');
    }
  };

  const handleDelete = async (experienceId: string) => {
    if (!confirm('Are you sure you want to delete this experience entry?')) return;

    try {
      const response = await fetch(`/api/portfolio/experience/${experienceId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        setSuccess('Experience deleted successfully!');
        fetchExperiences();
      } else {
        setError(result.error || 'Failed to delete experience');
      }
    } catch (err) {
      setError('Failed to delete experience');
    }
  };

  const handleTechnologiesChange = (value: string) => {
    const techArray = value.split(',').map(tech => tech.trim()).filter(tech => tech.length > 0);
    setFormData(prev => ({ ...prev, technologies: techArray }));
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => router.push('/admin')}
            variant="outlined"
          >
            Back to Admin
          </Button>
          <Typography variant="h4" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
            Manage Experience
          </Typography>
        </Box>
        <Button
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
          variant="contained"
        >
          Add Experience
        </Button>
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

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          md: 'repeat(2, 1fr)'
        },
        gap: 3
      }}>
        {experiences.map((exp) => (
          <Card key={exp.id} sx={{ position: 'relative' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Work color="primary" />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {exp.position}
                  </Typography>
                </Box>
                <Box>
                  <IconButton
                    size="small"
                    onClick={() => handleOpenDialog(exp)}
                    color="primary"
                  >
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => handleDelete(exp.id)}
                    color="error"
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </Box>
              </Box>

              <Typography variant="subtitle1" sx={{ color: 'text.secondary', mb: 1 }}>
                {exp.company}
              </Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                {exp.startDate} - {exp.endDate || 'Present'}
              </Typography>

              {exp.location && (
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  📍 {exp.location}
                </Typography>
              )}

              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                {exp.description}
              </Typography>

              {exp.technologies && exp.technologies.length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {exp.technologies.map((tech, index) => (
                    <Chip
                      key={index}
                      label={tech}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.75rem' }}
                    />
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>
            {editingExperience ? 'Edit Experience' : 'Add New Experience'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
              <Box sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)'
                },
                gap: 2
              }}>
                <TextField
                  label="Company"
                  value={formData.company}
                  onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                  required
                  fullWidth
                  placeholder="e.g., Google Inc."
                />
                <TextField
                  label="Position"
                  value={formData.position}
                  onChange={(e) => setFormData(prev => ({ ...prev, position: e.target.value }))}
                  required
                  fullWidth
                  placeholder="e.g., Senior Software Engineer"
                />
                <TextField
                  label="Location"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  fullWidth
                  placeholder="e.g., San Francisco, CA"
                />
                <TextField
                  label="Technologies (comma-separated)"
                  value={formData.technologies.join(', ')}
                  onChange={(e) => handleTechnologiesChange(e.target.value)}
                  fullWidth
                  placeholder="e.g., React, Node.js, TypeScript"
                />
                <TextField
                  label="Start Date"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                  required
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  label="End Date (leave empty if current)"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
              <TextField
                label="Description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                required
                fullWidth
                multiline
                rows={4}
                placeholder="Describe your role and responsibilities..."
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained" startIcon={<Save />}>
              {editingExperience ? 'Update' : 'Add'} Experience
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
}