import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  Grid, 
  Paper, 
  Box 
} from '@mui/material';
import GraphVisualization from './components/GraphVisualization';
import NodeDetails from './components/NodeDetails';
import GraphControls from './components/GraphControls';
import { GraphData, Node, Edge } from './types/graph';
import { graphService } from './services/graphService';
import './App.css';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [graphData, setGraphData] = useState<GraphData>({ nodes: [], edges: [] });
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadGraphData();
  }, []);

  const loadGraphData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await graphService.getGraphData();
      setGraphData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load graph data');
      console.error('Error loading graph data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleNodeSelect = (node: Node) => {
    setSelectedNode(node);
  };

  const handleRefresh = () => {
    loadGraphData();
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Knowledge Graph Visualization
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <Paper elevation={3} sx={{ height: '70vh', p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Graph Visualization
                </Typography>
                {loading && (
                  <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
                    <Typography>Loading graph data...</Typography>
                  </Box>
                )}
                {error && (
                  <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
                    <Typography color="error">Error: {error}</Typography>
                  </Box>
                )}
                {!loading && !error && (
                  <GraphVisualization 
                    data={graphData} 
                    onNodeSelect={handleNodeSelect}
                  />
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <GraphControls onRefresh={handleRefresh} />
                </Grid>
                <Grid item xs={12}>
                  <NodeDetails node={selectedNode} />
                </Grid>
              </Grid>
            </Grid>
          </Grid>

          <Box mt={2}>
            <Paper elevation={3} sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Graph Statistics
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6} md={3}>
                  <Typography variant="body2" color="textSecondary">
                    Nodes: {graphData.nodes.length}
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="body2" color="textSecondary">
                    Edges: {graphData.edges.length}
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="body2" color="textSecondary">
                    Node Types: {new Set(graphData.nodes.map(n => n.label)).size}
                  </Typography>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Typography variant="body2" color="textSecondary">
                    Relationship Types: {new Set(graphData.edges.map(e => e.relationship)).size}
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
          </Box>
        </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;
