'use client'

import { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Button, Alert, Card, CardContent,
  TextField, IconButton, Dialog, DialogTitle, DialogContent,
  DialogActions
} from '@mui/material';
import { Add, Edit, Delete, ArrowBack, Save, School } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { Education } from '../../../types';

export default function AdminEducation() {
  const router = useRouter();
  const [education, setEducation] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);
  const [formData, setFormData] = useState<{
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    description: string;
    location: string;
  }>({
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    description: '',
    location: ''
  });

  // Fetch education data
  useEffect(() => {
    fetchEducation();
  }, []);

  const fetchEducation = async () => {
    try {
      const response = await fetch('/api/portfolio/education');
      const result = await response.json();

      if (result.success) {
        setEducation(result.data);
      } else {
        setError('Failed to load education data');
      }
    } catch (err) {
      setError('Failed to load education data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (edu?: Education) => {
    if (edu) {
      setEditingEducation(edu);
      setFormData({
        institution: edu.institution,
        degree: edu.degree,
        field: edu.field,
        startDate: edu.startDate,
        endDate: edu.endDate || '',
        description: edu.description || '',
        location: edu.location || ''
      });
    } else {
      setEditingEducation(null);
      setFormData({
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        description: '',
        location: ''
      });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingEducation(null);
    setFormData({
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      description: '',
      location: ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const method = editingEducation ? 'PUT' : 'POST';
      const url = editingEducation
        ? `/api/portfolio/education/${editingEducation.id}`
        : '/api/portfolio/education';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess(editingEducation ? 'Education updated successfully!' : 'Education added successfully!');
        fetchEducation();
        handleCloseDialog();
      } else {
        setError(result.error || 'Failed to save education');
      }
    } catch (err) {
      setError('Failed to save education');
    }
  };

  const handleDelete = async (educationId: string) => {
    if (!confirm('Are you sure you want to delete this education entry?')) return;

    try {
      const response = await fetch(`/api/portfolio/education/${educationId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        setSuccess('Education deleted successfully!');
        fetchEducation();
      } else {
        setError(result.error || 'Failed to delete education');
      }
    } catch (err) {
      setError('Failed to delete education');
    }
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
            Manage Education
          </Typography>
        </Box>
        <Button
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
          variant="contained"
        >
          Add Education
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
        {education.map((edu) => (
          <Card key={edu.id} sx={{ position: 'relative' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <School color="primary" />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {edu.degree}
                  </Typography>
                </Box>
                <Box>
                  <IconButton
                    size="small"
                    onClick={() => handleOpenDialog(edu)}
                    color="primary"
                  >
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => handleDelete(edu.id)}
                    color="error"
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </Box>
              </Box>

              <Typography variant="subtitle1" sx={{ color: 'text.secondary', mb: 1 }}>
                {edu.institution}
              </Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                {edu.field}
              </Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                {edu.startDate} - {edu.endDate || 'Present'}
              </Typography>

              {edu.location && (
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  📍 {edu.location}
                </Typography>
              )}

              {edu.description && (
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {edu.description}
                </Typography>
              )}
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>
            {editingEducation ? 'Edit Education' : 'Add New Education'}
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
                  label="Institution"
                  value={formData.institution}
                  onChange={(e) => setFormData(prev => ({ ...prev, institution: e.target.value }))}
                  required
                  fullWidth
                  placeholder="e.g., Harvard University"
                />
                <TextField
                  label="Degree"
                  value={formData.degree}
                  onChange={(e) => setFormData(prev => ({ ...prev, degree: e.target.value }))}
                  required
                  fullWidth
                  placeholder="e.g., Bachelor of Science"
                />
                <TextField
                  label="Field of Study"
                  value={formData.field}
                  onChange={(e) => setFormData(prev => ({ ...prev, field: e.target.value }))}
                  required
                  fullWidth
                  placeholder="e.g., Computer Science"
                />
                <TextField
                  label="Location"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  fullWidth
                  placeholder="e.g., Cambridge, MA"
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
                fullWidth
                multiline
                rows={3}
                placeholder="Additional details about your education..."
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained" startIcon={<Save />}>
              {editingEducation ? 'Update' : 'Add'} Education
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
}