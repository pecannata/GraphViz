import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { NodeDetailsProps } from '../types/graph';

const NodeDetails: React.FC<NodeDetailsProps> = ({ node }) => {
  if (!node) {
    return (
      <Paper elevation={3} sx={{ p: 2, height: '300px' }}>
        <Typography variant="h6" gutterBottom>
          Node Details
        </Typography>
        <Box 
          display="flex" 
          justifyContent="center" 
          alignItems="center" 
          height="250px"
        >
          <Typography color="textSecondary">
            Select a node to view details
          </Typography>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper elevation={3} sx={{ p: 2, maxHeight: '400px', overflow: 'auto' }}>
      <Typography variant="h6" gutterBottom>
        Node Details
      </Typography>
      
      <Box mb={2}>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <Typography variant="subtitle1" fontWeight="bold">
            {node.properties.name || `Node ${node.id}`}
          </Typography>
          <Chip 
            label={node.label} 
            size="small" 
            color="primary" 
            variant="outlined"
          />
        </Box>
        <Typography variant="body2" color="textSecondary">
          ID: {node.id}
        </Typography>
      </Box>

      <Divider sx={{ my: 1 }} />

      <Typography variant="subtitle2" gutterBottom>
        Properties
      </Typography>
      
      {Object.keys(node.properties).length > 0 ? (
        <List dense>
          {Object.entries(node.properties).map(([key, value]) => (
            <ListItem key={key} sx={{ py: 0.5, px: 0 }}>
              <ListItemText
                primary={
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" fontWeight="medium">
                      {key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ')}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                    </Typography>
                  </Box>
                }
              />
            </ListItem>
          ))}
        </List>
      ) : (
        <Typography variant="body2" color="textSecondary" sx={{ fontStyle: 'italic' }}>
          No additional properties
        </Typography>
      )}

      {node.color && (
        <>
          <Divider sx={{ my: 1 }} />
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="body2">Color:</Typography>
            <Box
              sx={{
                width: 20,
                height: 20,
                backgroundColor: node.color,
                borderRadius: '4px',
                border: '1px solid #ccc',
              }}
            />
            <Typography variant="body2" color="textSecondary">
              {node.color}
            </Typography>
          </Box>
        </>
      )}

      {(node.x !== undefined && node.y !== undefined) && (
        <>
          <Divider sx={{ my: 1 }} />
          <Typography variant="body2" color="textSecondary">
            Position: ({Math.round(node.x)}, {Math.round(node.y)})
          </Typography>
        </>
      )}
    </Paper>
  );
};

export default NodeDetails;
