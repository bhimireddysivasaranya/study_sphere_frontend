import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Box } from '@mui/material';

const ResourceDetailsPage = () => {
  const { id } = useParams();

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Resource Details
      </Typography>
      <Box sx={{ mt: 3 }}>
        <Typography>Details for resource ID: {id}</Typography>
      </Box>
    </Container>
  );
};

export default ResourceDetailsPage;
