import React, { useState } from 'react';
import { Box, Button, Typography, CircularProgress, Slider, TextField } from '@mui/material';
import { compressionService } from '../services/api';

const CompressionPage: React.FC = () => {
  const [quality, setQuality] = useState(80);
  const [strategy, setStrategy] = useState('adaptive');
  const [isCompressing, setIsCompressing] = useState(false);

  const handleCompress = async () => {
    setIsCompressing(true);
    try {
      // TODO: Implement compression
      console.log('Starting compression...');
    } catch (error) {
      console.error('Compression failed', error);
    } finally {
      setIsCompressing(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Intelligent Compression
      </Typography>

      <Typography variant="body1" paragraph>
        Compress your photos intelligently while preserving visual quality using similarity analysis.
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography gutterBottom>Quality: {quality}%</Typography>
        <Slider
          value={quality}
          onChange={(e, value) => setQuality(value as number)}
          min={50}
          max={100}
          marks
        />
      </Box>

      <Button
        variant="contained"
        onClick={handleCompress}
        disabled={isCompressing}
      >
        {isCompressing ? <CircularProgress size={24} /> : 'Start Compression'}
      </Button>
    </Box>
  );
};

export default CompressionPage;
