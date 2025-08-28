import axios from 'axios';
import { GraphData, Node, Edge, GraphQuery, GraphAnalytics } from '../types/graph';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const graphService = {
  // Get all graph data (nodes and edges)
  async getGraphData(): Promise<GraphData> {
    try {
      const response = await apiClient.get('/graph/data');
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch graph data');
    }
  },

  // Get all nodes
  async getNodes(): Promise<Node[]> {
    try {
      const response = await apiClient.get('/graph/nodes');
      return response.data.nodes || [];
    } catch (error) {
      throw new Error('Failed to fetch nodes');
    }
  },

  // Get all edges
  async getEdges(): Promise<Edge[]> {
    try {
      const response = await apiClient.get('/graph/edges');
      return response.data.edges || [];
    } catch (error) {
      throw new Error('Failed to fetch edges');
    }
  },

  // Get subgraph around a specific node
  async getSubgraph(nodeId: string | number, depth: number = 1): Promise<GraphData> {
    try {
      const response = await apiClient.get(`/graph/subgraph/${nodeId}?depth=${depth}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch subgraph');
    }
  },

  // Execute custom graph query
  async executeQuery(query: GraphQuery): Promise<any> {
    try {
      const response = await apiClient.post('/graph/query', query);
      return response.data;
    } catch (error) {
      throw new Error('Failed to execute graph query');
    }
  },

  // Get graph analytics
  async getAnalytics(): Promise<GraphAnalytics> {
    try {
      const response = await apiClient.get('/analytics');
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch graph analytics');
    }
  },

  // Find shortest path between two nodes
  async getShortestPath(fromId: string | number, toId: string | number): Promise<{
    path: Node[];
    distance: number;
  }> {
    try {
      const response = await apiClient.get(`/analytics/paths/${fromId}/${toId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to find shortest path');
    }
  },

  // Get node centrality measures
  async getCentrality(): Promise<Record<string, number>> {
    try {
      const response = await apiClient.get('/analytics/centrality');
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch centrality measures');
    }
  },

  // Detect communities in the graph
  async getCommunities(): Promise<string[][]> {
    try {
      const response = await apiClient.get('/analytics/communities');
      return response.data;
    } catch (error) {
      throw new Error('Failed to detect communities');
    }
  },

  // Create a new node
  async createNode(node: Omit<Node, 'id'>): Promise<Node> {
    try {
      const response = await apiClient.post('/graph/nodes', node);
      return response.data;
    } catch (error) {
      throw new Error('Failed to create node');
    }
  },

  // Update a node
  async updateNode(id: string | number, updates: Partial<Node>): Promise<Node> {
    try {
      const response = await apiClient.put(`/graph/nodes/${id}`, updates);
      return response.data;
    } catch (error) {
      throw new Error('Failed to update node');
    }
  },

  // Delete a node
  async deleteNode(id: string | number): Promise<void> {
    try {
      await apiClient.delete(`/graph/nodes/${id}`);
    } catch (error) {
      throw new Error('Failed to delete node');
    }
  },

  // Create a new edge
  async createEdge(edge: Omit<Edge, 'id'>): Promise<Edge> {
    try {
      const response = await apiClient.post('/graph/edges', edge);
      return response.data;
    } catch (error) {
      throw new Error('Failed to create edge');
    }
  },

  // Update an edge
  async updateEdge(id: string | number, updates: Partial<Edge>): Promise<Edge> {
    try {
      const response = await apiClient.put(`/graph/edges/${id}`, updates);
      return response.data;
    } catch (error) {
      throw new Error('Failed to update edge');
    }
  },

  // Delete an edge
  async deleteEdge(id: string | number): Promise<void> {
    try {
      await apiClient.delete(`/graph/edges/${id}`);
    } catch (error) {
      throw new Error('Failed to delete edge');
    }
  },
};
