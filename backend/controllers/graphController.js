const graphService = require('../services/graphService');

class GraphController {
  // Get all nodes
  async getNodes(req, res) {
    try {
      const nodes = await graphService.getAllNodes();
      res.json({
        success: true,
        data: { nodes },
        message: `Retrieved ${nodes.length} nodes`
      });
    } catch (error) {
      console.error('Error in getNodes:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        message: 'Failed to retrieve nodes'
      });
    }
  }

  // Get all edges
  async getEdges(req, res) {
    try {
      const edges = await graphService.getAllEdges();
      res.json({
        success: true,
        data: { edges },
        message: `Retrieved ${edges.length} edges`
      });
    } catch (error) {
      console.error('Error in getEdges:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        message: 'Failed to retrieve edges'
      });
    }
  }

  // Get complete graph data
  async getGraphData(req, res) {
    try {
      const graphData = await graphService.getGraphData();
      res.json({
        success: true,
        data: graphData,
        message: `Retrieved graph with ${graphData.nodes.length} nodes and ${graphData.edges.length} edges`
      });
    } catch (error) {
      console.error('Error in getGraphData:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        message: 'Failed to retrieve graph data'
      });
    }
  }

  // Get subgraph around a node
  async getSubgraph(req, res) {
    try {
      const { nodeId } = req.params;
      const { depth = 1 } = req.query;
      
      if (!nodeId) {
        return res.status(400).json({
          success: false,
          error: 'Node ID is required',
          message: 'Please provide a valid node ID'
        });
      }

      const subgraph = await graphService.getSubgraph(nodeId, parseInt(depth));
      res.json({
        success: true,
        data: subgraph,
        message: `Retrieved subgraph around node ${nodeId} with depth ${depth}`
      });
    } catch (error) {
      console.error('Error in getSubgraph:', error);
      const statusCode = error.message.includes('not found') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        error: error.message,
        message: 'Failed to retrieve subgraph'
      });
    }
  }

  // Get node by ID
  async getNodeById(req, res) {
    try {
      const { nodeId } = req.params;
      
      if (!nodeId) {
        return res.status(400).json({
          success: false,
          error: 'Node ID is required',
          message: 'Please provide a valid node ID'
        });
      }

      const node = await graphService.getNodeById(nodeId);
      
      if (!node) {
        return res.status(404).json({
          success: false,
          error: 'Node not found',
          message: `Node with ID ${nodeId} does not exist`
        });
      }

      res.json({
        success: true,
        data: { node },
        message: `Retrieved node ${nodeId}`
      });
    } catch (error) {
      console.error('Error in getNodeById:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        message: 'Failed to retrieve node'
      });
    }
  }

  // Create a new node
  async createNode(req, res) {
    try {
      const { label, properties } = req.body;
      
      if (!label) {
        return res.status(400).json({
          success: false,
          error: 'Label is required',
          message: 'Please provide a label for the node'
        });
      }

      const nodeData = { label, properties: properties || {} };
      const newNode = await graphService.createNode(nodeData);
      
      res.status(201).json({
        success: true,
        data: { node: newNode },
        message: `Created new ${label} node with ID ${newNode.id}`
      });
    } catch (error) {
      console.error('Error in createNode:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        message: 'Failed to create node'
      });
    }
  }

  // Execute custom query
  async executeQuery(req, res) {
    try {
      const { query, parameters } = req.body;
      
      if (!query) {
        return res.status(400).json({
          success: false,
          error: 'Query is required',
          message: 'Please provide a PGQL query'
        });
      }

      const result = await graphService.executeCustomQuery(query, parameters);
      
      res.json({
        success: true,
        data: result,
        message: 'Query executed successfully'
      });
    } catch (error) {
      console.error('Error in executeQuery:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        message: 'Failed to execute query'
      });
    }
  }

  // Search nodes
  async searchNodes(req, res) {
    try {
      const { q: searchTerm } = req.query;
      
      if (!searchTerm) {
        return res.status(400).json({
          success: false,
          error: 'Search term is required',
          message: 'Please provide a search term'
        });
      }

      // For now, get all nodes and filter client-side
      // In production, this should be done with a database query
      const allNodes = await graphService.getAllNodes();
      const filteredNodes = allNodes.filter(node => {
        const searchLower = searchTerm.toLowerCase();
        return (
          node.label.toLowerCase().includes(searchLower) ||
          JSON.stringify(node.properties).toLowerCase().includes(searchLower)
        );
      });

      res.json({
        success: true,
        data: { nodes: filteredNodes },
        message: `Found ${filteredNodes.length} nodes matching "${searchTerm}"`
      });
    } catch (error) {
      console.error('Error in searchNodes:', error);
      res.status(500).json({
        success: false,
        error: error.message,
        message: 'Failed to search nodes'
      });
    }
  }
}

module.exports = new GraphController();
