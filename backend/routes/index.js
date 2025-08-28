const express = require('express');
const graphController = require('../controllers/graphController');
const analyticsController = require('../controllers/analyticsController');

const router = express.Router();

// Health check route
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Knowledge Graph API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Graph data routes
router.get('/graph/data', graphController.getGraphData);
router.get('/graph/nodes', graphController.getNodes);
router.get('/graph/edges', graphController.getEdges);
router.get('/graph/nodes/:nodeId', graphController.getNodeById);
router.get('/graph/subgraph/:nodeId', graphController.getSubgraph);
router.get('/graph/search', graphController.searchNodes);

// Graph manipulation routes
router.post('/graph/nodes', graphController.createNode);
router.post('/graph/query', graphController.executeQuery);

// Analytics routes
router.get('/analytics', analyticsController.getAnalytics);
router.get('/analytics/statistics', analyticsController.getStatistics);
router.get('/analytics/centrality', analyticsController.getCentrality);
router.get('/analytics/communities', analyticsController.getCommunities);
router.get('/analytics/paths/:fromId/:toId', analyticsController.getShortestPath);

// API documentation route
router.get('/docs', (req, res) => {
  res.json({
    success: true,
    message: 'Knowledge Graph API Documentation',
    endpoints: {
      health: {
        method: 'GET',
        path: '/api/health',
        description: 'Health check endpoint'
      },
      graphData: {
        method: 'GET',
        path: '/api/graph/data',
        description: 'Get complete graph data (nodes and edges)'
      },
      nodes: {
        method: 'GET',
        path: '/api/graph/nodes',
        description: 'Get all nodes'
      },
      edges: {
        method: 'GET',
        path: '/api/graph/edges',
        description: 'Get all edges'
      },
      nodeById: {
        method: 'GET',
        path: '/api/graph/nodes/:nodeId',
        description: 'Get a specific node by ID'
      },
      subgraph: {
        method: 'GET',
        path: '/api/graph/subgraph/:nodeId',
        description: 'Get subgraph around a node',
        queryParams: {
          depth: 'Number of hops (default: 1)'
        }
      },
      search: {
        method: 'GET',
        path: '/api/graph/search',
        description: 'Search nodes',
        queryParams: {
          q: 'Search term'
        }
      },
      createNode: {
        method: 'POST',
        path: '/api/graph/nodes',
        description: 'Create a new node',
        body: {
          label: 'Node label (required)',
          properties: 'Node properties object'
        }
      },
      customQuery: {
        method: 'POST',
        path: '/api/graph/query',
        description: 'Execute custom PGQL query',
        body: {
          query: 'PGQL query string (required)',
          parameters: 'Query parameters object'
        }
      },
      analytics: {
        method: 'GET',
        path: '/api/analytics',
        description: 'Get basic graph analytics'
      },
      statistics: {
        method: 'GET',
        path: '/api/analytics/statistics',
        description: 'Get detailed graph statistics'
      },
      centrality: {
        method: 'GET',
        path: '/api/analytics/centrality',
        description: 'Get node centrality measures'
      },
      communities: {
        method: 'GET',
        path: '/api/analytics/communities',
        description: 'Detect communities in the graph'
      },
      shortestPath: {
        method: 'GET',
        path: '/api/analytics/paths/:fromId/:toId',
        description: 'Find shortest path between two nodes'
      }
    },
    examples: {
      getGraphData: 'GET /api/graph/data',
      searchNodes: 'GET /api/graph/search?q=john',
      getSubgraph: 'GET /api/graph/subgraph/1?depth=2',
      createNode: 'POST /api/graph/nodes { "label": "Person", "properties": { "name": "John Doe" } }',
      shortestPath: 'GET /api/analytics/paths/1/5'
    }
  });
});

module.exports = router;
