import React, { useEffect, useState } from 'react';
import { Box, Container, Grid, Typography, Paper, CircularProgress } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { resourcesAPI } from '../services/api';

const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalResources: 0,
    recentResources: [],
    popularResources: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // In a real app, you would fetch this data from your API
        // const [resourcesRes, popularRes] = await Promise.all([
        //   resourcesAPI.getResources({ limit: 5 }),
        //   resourcesAPI.getPopularResources(),
        // ]);

        // Mock data for now
        setTimeout(() => {
          setStats({
            totalResources: 42,
            recentResources: [
              { id: 1, title: 'Introduction to React', subject: 'Web Development', downloads: 15 },
              { id: 2, title: 'Database Design', subject: 'Database', downloads: 8 },
              { id: 3, title: 'Algorithms', subject: 'Computer Science', downloads: 23 },
            ],
            popularResources: [
              { name: 'Web Dev', count: 15 },
              { name: 'Database', count: 8 },
              { name: 'Algorithms', count: 23 },
              { name: 'Networking', count: 12 },
              { name: 'AI/ML', count: 18 },
            ],
            loading: false,
          });
        }, 500);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setStats(prev => ({
          ...prev,
          error: 'Failed to load dashboard data',
          loading: false,
        }));
      }
    };

    fetchDashboardData();
  }, []);

  if (stats.loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        {/* Stats Card */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Total Resources
            </Typography>
            <Typography variant="h3" color="primary">
              {stats.totalResources}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Available study materials
            </Typography>
          </Paper>
        </Grid>

        {/* Recent Uploads */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Recent Uploads
            </Typography>
            {stats.recentResources.length > 0 ? (
              <Box>
                {stats.recentResources.map((resource) => (
                  <Box key={resource.id} sx={{ mb: 2, p: 2, border: '1px solid #eee', borderRadius: 1 }}>
                    <Typography variant="subtitle1">{resource.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {resource.subject} • {resource.downloads} downloads
                    </Typography>
                  </Box>
                ))}
              </Box>
            ) : (
              <Typography>No recent uploads</Typography>
            )}
          </Paper>
        </Grid>

        {/* Resource Distribution */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Resource Distribution by Category
            </Typography>
            <Box sx={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.popularResources}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#8884d8" name="Resources" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;
