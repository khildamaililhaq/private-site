'use client'

import { useState, useEffect } from 'react';
import {
  Container, Typography, Box, Button, Alert, Card, CardContent,
  TextField, Select, MenuItem, FormControl, InputLabel, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, Chip, Tabs, Tab
} from '@mui/material';
import { Add, Edit, Delete, ArrowBack, Save, GitHub, Launch, Star } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { Project, ProjectType } from '../../../types';

export default function AdminProjects() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [tabValue, setTabValue] = useState<ProjectType | 'all'>('all');
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    longDescription: string;
    type: ProjectType;
    technologies: string[];
    githubUrl: string;
    liveUrl: string;
    imageUrl: string;
    featured: boolean;
    startDate: string;
    endDate: string;
  }>({
    title: '',
    description: '',
    longDescription: '',
    type: 'commercial',
    technologies: [],
    githubUrl: '',
    liveUrl: '',
    imageUrl: '',
    featured: false,
    startDate: '',
    endDate: ''
  });

  // Fetch projects data
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/portfolio/projects');
      const result = await response.json();

      if (result.success) {
        setProjects(result.data);
      } else {
        setError('Failed to load projects data');
      }
    } catch (err) {
      setError('Failed to load projects data');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (project?: Project) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title,
        description: project.description,
        longDescription: project.longDescription || '',
        type: project.type,
        technologies: project.technologies || [],
        githubUrl: project.githubUrl || '',
        liveUrl: project.liveUrl || '',
        imageUrl: project.imageUrl || '',
        featured: project.featured || false,
        startDate: project.startDate || '',
        endDate: project.endDate || ''
      });
    } else {
      setEditingProject(null);
      setFormData({
        title: '',
        description: '',
        longDescription: '',
        type: 'commercial',
        technologies: [],
        githubUrl: '',
        liveUrl: '',
        imageUrl: '',
        featured: false,
        startDate: '',
        endDate: ''
      });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingProject(null);
    setFormData({
      title: '',
      description: '',
      longDescription: '',
      type: 'commercial',
      technologies: [],
      githubUrl: '',
      liveUrl: '',
      imageUrl: '',
      featured: false,
      startDate: '',
      endDate: ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const method = editingProject ? 'PUT' : 'POST';
      const url = editingProject
        ? `/api/portfolio/projects/${editingProject.id}`
        : '/api/portfolio/projects';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess(editingProject ? 'Project updated successfully!' : 'Project added successfully!');
        fetchProjects();
        handleCloseDialog();
      } else {
        setError(result.error || 'Failed to save project');
      }
    } catch (err) {
      setError('Failed to save project');
    }
  };

  const handleDelete = async (projectId: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      const response = await fetch(`/api/portfolio/projects/${projectId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        setSuccess('Project deleted successfully!');
        fetchProjects();
      } else {
        setError(result.error || 'Failed to delete project');
      }
    } catch (err) {
      setError('Failed to delete project');
    }
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: ProjectType | 'all') => {
    setTabValue(newValue);
  };

  const filteredProjects = tabValue === 'all'
    ? projects
    : projects.filter(project => project.type === tabValue);

  const getTypeColor = (type: ProjectType) => {
    return type === 'commercial' ? 'primary' : 'secondary';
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
            Manage Projects
          </Typography>
        </Box>
        <Button
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
          variant="contained"
        >
          Add Project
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

      <Box sx={{ mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="project type tabs">
          <Tab label="All Projects" value="all" />
          <Tab label="Commercial" value="commercial" />
          <Tab label="Open Source" value="opensource" />
        </Tabs>
      </Box>

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)'
        },
        gap: 2
      }}>
        {filteredProjects.map((project) => (
          <Card key={project.id} sx={{ position: 'relative' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', flex: 1, mr: 1 }}>
                  {project.title}
                </Typography>
                <Box>
                  {project.featured && <Star sx={{ color: 'warning.main', fontSize: 20 }} />}
                  <IconButton
                    size="small"
                    onClick={() => handleOpenDialog(project)}
                    color="primary"
                  >
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => handleDelete(project.id)}
                    color="error"
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </Box>
              </Box>

              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                {project.description}
              </Typography>

              <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                {project.technologies?.slice(0, 3).map((tech, index) => (
                  <Chip key={index} label={tech} size="small" variant="outlined" />
                ))}
                {project.technologies && project.technologies.length > 3 && (
                  <Chip label={`+${project.technologies.length - 3}`} size="small" variant="outlined" />
                )}
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Chip
                  label={project.type === 'commercial' ? 'Commercial' : 'Open Source'}
                  color={getTypeColor(project.type)}
                  size="small"
                />
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {project.githubUrl && (
                    <IconButton size="small" href={project.githubUrl} target="_blank">
                      <GitHub fontSize="small" />
                    </IconButton>
                  )}
                  {project.liveUrl && (
                    <IconButton size="small" href={project.liveUrl} target="_blank">
                      <Launch fontSize="small" />
                    </IconButton>
                  )}
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>
            {editingProject ? 'Edit Project' : 'Add New Project'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
              <TextField
                label="Project Title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                required
                fullWidth
              />

              <TextField
                label="Short Description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                required
                fullWidth
                multiline
                rows={2}
              />

              <TextField
                label="Long Description"
                value={formData.longDescription}
                onChange={(e) => setFormData(prev => ({ ...prev, longDescription: e.target.value }))}
                fullWidth
                multiline
                rows={4}
              />

              <FormControl fullWidth required>
                <InputLabel>Project Type</InputLabel>
                <Select
                  value={formData.type}
                  label="Project Type"
                  onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as ProjectType }))}
                >
                  <MenuItem value="commercial">Commercial</MenuItem>
                  <MenuItem value="opensource">Open Source</MenuItem>
                </Select>
              </FormControl>

              <TextField
                label="Technologies (comma-separated)"
                value={formData.technologies.join(', ')}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  technologies: e.target.value.split(',').map(t => t.trim()).filter(t => t)
                }))}
                fullWidth
                placeholder="React, Node.js, PostgreSQL"
              />

              <TextField
                label="GitHub URL"
                value={formData.githubUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, githubUrl: e.target.value }))}
                fullWidth
                type="url"
              />

              <TextField
                label="Live URL"
                value={formData.liveUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, liveUrl: e.target.value }))}
                fullWidth
                type="url"
              />

              <TextField
                label="Image URL"
                value={formData.imageUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                fullWidth
                type="url"
              />

              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField
                  label="Start Date"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                  fullWidth
                  type="date"
                  InputLabelProps={{ shrink: true }}
                />

                <TextField
                  label="End Date"
                  value={formData.endDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                  fullWidth
                  type="date"
                  InputLabelProps={{ shrink: true }}
                />
              </Box>

              <FormControl fullWidth>
                <InputLabel>Featured</InputLabel>
                <Select
                  value={formData.featured}
                  label="Featured"
                  onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.value === 'true' }))}
                >
                  <MenuItem value="false">No</MenuItem>
                  <MenuItem value="true">Yes</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained" startIcon={<Save />}>
              {editingProject ? 'Update' : 'Add'} Project
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
}