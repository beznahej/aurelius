import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';
import { photoService } from '../services/api';

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState({
    totalPhotos: 0,
    potentialDuplicates: 0,
    compressionSavings: '0 MB',
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        // TODO: Load statistics from API
        setStats({
          totalPhotos: 0,
          potentialDuplicates: 0,
          compressionSavings: '0 MB',
        });
      } catch (error) {
        console.error('Failed to load statistics', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadStats();
  }, []);

  const handleSync = async () => {
    setIsLoading(true);
    try {
      await photoService.syncPhotos();
      // Reload stats
    } catch (error) {
      console.error('Sync failed', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <CircularProgress />;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Photos
              </Typography>
              <Typography variant="h5">{stats.totalPhotos}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Potential Duplicates
              </Typography>
              <Typography variant="h5">{stats.potentialDuplicates}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Compression Savings
              </Typography>
              <Typography variant="h5">{stats.compressionSavings}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Button variant="contained" onClick={handleSync}>
        Sync Photos with Google
      </Button>
    </Box>
  );
};

export default DashboardPage;
