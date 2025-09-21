import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const About: React.FC = () => (
  <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h3" gutterBottom>About TechMart</Typography>
      <Typography variant="h6" color="text.secondary">Company information coming soon...</Typography>
    </Box>
  </Container>
);

export default About;