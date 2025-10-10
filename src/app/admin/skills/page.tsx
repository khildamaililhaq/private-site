'use client'

import { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Button, Alert, Card, CardContent,
  TextField, Select, MenuItem, FormControl, InputLabel, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, Chip
} from '@mui/material';
import { Add, Edit, Delete, ArrowBack, Save } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { Skill } from '../../../types';

export default function AdminSkills() {
  const router = useRouter();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    category: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  }>({
    name: '',
    category: '',
    level: 'Beginner'
  });

  // Fetch skills data
  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await fetch('/api/portfolio/skills');
      const result = await response.json();

      if (result.success) {
        setSkills(result.data);
      } else {
        setError('Failed to load skills data');
      }
    } catch (err) {
      setError('Failed to load skills data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (skill?: Skill) => {
    if (skill) {
      setEditingSkill(skill);
      setFormData({
        name: skill.name,
        category: skill.category,
        level: skill.level
      });
    } else {
      setEditingSkill(null);
      setFormData({
        name: '',
        category: '',
        level: 'Beginner'
      });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingSkill(null);
    setFormData({
      name: '',
      category: '',
      level: 'Beginner'
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const method = editingSkill ? 'PUT' : 'POST';
      const url = editingSkill
        ? `/api/portfolio/skills/${editingSkill.id}`
        : '/api/portfolio/skills';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess(editingSkill ? 'Skill updated successfully!' : 'Skill added successfully!');
        fetchSkills();
        handleCloseDialog();
      } else {
        setError(result.error || 'Failed to save skill');
      }
    } catch (err) {
      setError('Failed to save skill');
    }
  };

  const handleDelete = async (skillId: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return;

    try {
      const response = await fetch(`/api/portfolio/skills/${skillId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        setSuccess('Skill deleted successfully!');
        fetchSkills();
      } else {
        setError(result.error || 'Failed to delete skill');
      }
    } catch (err) {
      setError('Failed to delete skill');
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Expert': return 'success';
      case 'Advanced': return 'primary';
      case 'Intermediate': return 'warning';
      case 'Beginner': return 'error';
      default: return 'default';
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
            Manage Skills
          </Typography>
        </Box>
        <Button
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
          variant="contained"
        >
          Add Skill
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
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)'
        },
        gap: 2
      }}>
        {skills.map((skill) => (
          <Card key={skill.id} sx={{ position: 'relative' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {skill.name}
                </Typography>
                <Box>
                  <IconButton
                    size="small"
                    onClick={() => handleOpenDialog(skill)}
                    color="primary"
                  >
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => handleDelete(skill.id)}
                    color="error"
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </Box>
              </Box>

              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                {skill.category}
              </Typography>

              <Chip
                label={skill.level}
                color={getLevelColor(skill.level)}
                size="small"
              />
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>
            {editingSkill ? 'Edit Skill' : 'Add New Skill'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
              <TextField
                label="Skill Name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
                fullWidth
              />

              <TextField
                label="Category"
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                required
                fullWidth
                placeholder="e.g., Frontend, Backend, Database"
              />

              <FormControl fullWidth required>
                <InputLabel>Level</InputLabel>
                <Select
                  value={formData.level}
                  label="Level"
                  onChange={(e) => setFormData(prev => ({ ...prev, level: e.target.value as any }))}
                >
                  <MenuItem value="Beginner">Beginner</MenuItem>
                  <MenuItem value="Intermediate">Intermediate</MenuItem>
                  <MenuItem value="Advanced">Advanced</MenuItem>
                  <MenuItem value="Expert">Expert</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained" startIcon={<Save />}>
              {editingSkill ? 'Update' : 'Add'} Skill
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
}