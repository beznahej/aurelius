import React, { useState } from 'react';
import { Box, Button, Typography, CircularProgress, Card, Grid } from '@mui/material';
import { analysisService } from '../services/api';

const DuplicatesPage: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      // TODO: Implement duplicate analysis
      console.log('Starting duplicate analysis...');
    } catch (error) {
      console.error('Analysis failed', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Duplicate Detection
      </Typography>

      <Typography variant="body1" paragraph>
        Find and remove duplicate photos using advanced AI-based image analysis.
      </Typography>

      <Button
        variant="contained"
        onClick={handleAnalyze}
        disabled={isAnalyzing}
        sx={{ mb: 4 }}
      >
        {isAnalyzing ? <CircularProgress size={24} /> : 'Analyze for Duplicates'}
      </Button>

      {results && (
        <Grid container spacing={2}>
          {/* Render duplicate results */}
        </Grid>
      )}
    </Box>
  );
};

export default DuplicatesPage;
