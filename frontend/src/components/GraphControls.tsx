import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Button,
  Box,
  IconButton,
  Tooltip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Refresh as RefreshIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  CenterFocusStrong as CenterIcon,
  Search as SearchIcon,
  Analytics as AnalyticsIcon,
} from '@mui/icons-material';
import { GraphControlsProps } from '../types/graph';

const GraphControls: React.FC<GraphControlsProps> = ({ 
  onRefresh,
  onReset,
  onZoomIn,
  onZoomOut,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [analyticsOpen, setAnalyticsOpen] = useState(false);

  const handleSearch = () => {
    // TODO: Implement search functionality
    console.log('Searching for:', searchQuery);
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleAnalytics = () => {
    // TODO: Implement analytics functionality
    console.log('Opening analytics');
    setAnalyticsOpen(true);
  };

  return (
    <>
      <Paper elevation={3} sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Graph Controls
        </Typography>
        
        <Box display="flex" flexDirection="column" gap={2}>
          {/* Primary Actions */}
          <Box display="flex" gap={1} flexWrap="wrap">
            <Tooltip title="Refresh Graph Data">
              <Button
                variant="contained"
                startIcon={<RefreshIcon />}
                onClick={onRefresh}
                size="small"
              >
                Refresh
              </Button>
            </Tooltip>
            
            <Tooltip title="Search Nodes">
              <Button
                variant="outlined"
                startIcon={<SearchIcon />}
                onClick={() => setSearchOpen(true)}
                size="small"
              >
                Search
              </Button>
            </Tooltip>
            
            <Tooltip title="Analytics">
              <Button
                variant="outlined"
                startIcon={<AnalyticsIcon />}
                onClick={handleAnalytics}
                size="small"
              >
                Analytics
              </Button>
            </Tooltip>
          </Box>

          {/* Zoom Controls */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              View Controls
            </Typography>
            <Box display="flex" gap={1}>
              {onZoomIn && (
                <Tooltip title="Zoom In">
                  <IconButton size="small" onClick={onZoomIn}>
                    <ZoomInIcon />
                  </IconButton>
                </Tooltip>
              )}
              
              {onZoomOut && (
                <Tooltip title="Zoom Out">
                  <IconButton size="small" onClick={onZoomOut}>
                    <ZoomOutIcon />
                  </IconButton>
                </Tooltip>
              )}
              
              {onReset && (
                <Tooltip title="Center Graph">
                  <IconButton size="small" onClick={onReset}>
                    <CenterIcon />
                  </IconButton>
                </Tooltip>
              )}
            </Box>
          </Box>

          {/* Legend */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Node Types
            </Typography>
            <Box display="flex" flexDirection="column" gap={0.5}>
              {[
                { label: 'Person', color: '#4CAF50' },
                { label: 'Company', color: '#2196F3' },
                { label: 'Department', color: '#FF9800' },
                { label: 'Project', color: '#9C27B0' },
              ].map(({ label, color }) => (
                <Box key={label} display="flex" alignItems="center" gap={1}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      backgroundColor: color,
                      borderRadius: '2px',
                    }}
                  />
                  <Typography variant="caption">{label}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Search Dialog */}
      <Dialog open={searchOpen} onClose={() => setSearchOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Search Nodes</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="Search by name or property"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSearch();
              }
            }}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSearchOpen(false)}>Cancel</Button>
          <Button onClick={handleSearch} variant="contained">Search</Button>
        </DialogActions>
      </Dialog>

      {/* Analytics Dialog */}
      <Dialog open={analyticsOpen} onClose={() => setAnalyticsOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Graph Analytics</DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Analytics features coming soon:
          </Typography>
          <ul>
            <li>Node centrality measures</li>
            <li>Community detection</li>
            <li>Shortest path analysis</li>
            <li>Graph density metrics</li>
          </ul>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAnalyticsOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default GraphControls;
