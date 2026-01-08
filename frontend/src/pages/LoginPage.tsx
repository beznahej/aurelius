import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography, Container } from '@mui/material';
import { authService } from '../services/api';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        await authService.getCurrentUser();
        navigate('/');
      } catch {
        // User not logged in, stay on login page
      }
    };
    checkAuth();
  }, [navigate]);

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          gap: 2,
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom>
          Aurelius
        </Typography>
        <Typography variant="body1" color="textSecondary" gutterBottom>
          Manage your Google Photos with AI-powered duplicate detection and compression
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => authService.loginWithGoogle()}
        >
          Login with Google
        </Button>
      </Box>
    </Container>
  );
};

export default LoginPage;
