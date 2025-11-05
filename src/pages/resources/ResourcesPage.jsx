import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const ResourcesPage = () => {
  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Study Resources
      </Typography>
      <Box sx={{ mt: 3 }}>
        <Typography>Resources list will be displayed here</Typography>
      </Box>
    </Container>
  );
};

export default ResourcesPage;
