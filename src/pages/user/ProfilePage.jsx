import React from 'react';
import { Container, Typography, Box, Avatar, Paper } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        My Profile
      </Typography>
      <Paper sx={{ p: 4, mt: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <Avatar 
            sx={{ width: 80, height: 80, mr: 3, bgcolor: 'primary.main' }}
            src={user?.avatar}
          >
            {user?.name?.charAt(0)?.toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="h5">{user?.name}</Typography>
            <Typography color="text.secondary">{user?.email}</Typography>
            <Typography color="text.secondary">{user?.college}</Typography>
            <Typography color="text.secondary">
              {user?.department} - {user?.section}
            </Typography>
          </Box>
        </Box>
        <Typography>Profile details and settings will be displayed here</Typography>
      </Paper>
    </Container>
  );
};

export default ProfilePage;
