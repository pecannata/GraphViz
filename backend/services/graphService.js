const { executeQuery, executeTransaction } = require('../config/database');

class GraphService {
  // Get all nodes from the database
  async getAllNodes() {
    try {
      const query = `
        SELECT 
          node_id as id,
          label,
          properties,
          created_date,
          updated_date
        FROM nodes 
        ORDER BY node_id
      `;
      
      const result = await executeQuery(query);
      
      return result.rows.map(row => ({
        id: row.ID,
        label: row.LABEL,
        properties: row.PROPERTIES ? JSON.parse(row.PROPERTIES) : {},
        createdDate: row.CREATED_DATE,
        updatedDate: row.UPDATED_DATE
      }));
    } catch (error) {
      console.error('Error fetching nodes:', error);
      throw new Error('Failed to fetch nodes from database');
    }
  }

  // Get all edges from the database
  async getAllEdges() {
    try {
      const query = `
        SELECT 
          edge_id as id,
          from_node_id as from_node,
          to_node_id as to_node,
          relationship_type,
          properties,
          created_date,
          updated_date
        FROM edges 
        ORDER BY edge_id
      `;
      
      const result = await executeQuery(query);
      
      return result.rows.map(row => ({
        id: row.ID,
        from: row.FROM_NODE,
        to: row.TO_NODE,
        relationship: row.RELATIONSHIP_TYPE,
        properties: row.PROPERTIES ? JSON.parse(row.PROPERTIES) : {},
        createdDate: row.CREATED_DATE,
        updatedDate: row.UPDATED_DATE
      }));
    } catch (error) {
      console.error('Error fetching edges:', error);
      throw new Error('Failed to fetch edges from database');
    }
  }

  // Get complete graph data (nodes and edges)
  async getGraphData() {
    try {
      const [nodes, edges] = await Promise.all([
        this.getAllNodes(),
        this.getAllEdges()
      ]);
      
      return { nodes, edges };
    } catch (error) {
      console.error('Error fetching graph data:', error);
      throw new Error('Failed to fetch graph data');
    }
  }

  // Get subgraph around a specific node
  async getSubgraph(nodeId, depth = 1) {
    try {
      // Get the central node
      const centralNodeQuery = `
        SELECT 
          node_id as id,
          label,
          properties,
          created_date,
          updated_date
        FROM nodes 
        WHERE node_id = :nodeId
      `;
      
      const centralNodeResult = await executeQuery(centralNodeQuery, { nodeId });
      
      if (centralNodeResult.rows.length === 0) {
        throw new Error(`Node with ID ${nodeId} not found`);
      }

      // Get connected nodes within the specified depth
      const subgraphQuery = `
        WITH connected_nodes AS (
          SELECT DISTINCT 
            CASE 
              WHEN from_node_id = :nodeId THEN to_node_id 
              ELSE from_node_id 
            END as connected_id
          FROM edges 
          WHERE from_node_id = :nodeId OR to_node_id = :nodeId
        )
        SELECT 
          n.node_id as id,
          n.label,
          n.properties,
          n.created_date,
          n.updated_date
        FROM nodes n
        WHERE n.node_id = :nodeId 
           OR n.node_id IN (SELECT connected_id FROM connected_nodes)
        ORDER BY n.node_id
      `;
      
      const nodesResult = await executeQuery(subgraphQuery, { nodeId });
      const nodeIds = nodesResult.rows.map(row => row.ID);
      
      // Get edges between these nodes
      const edgesQuery = `
        SELECT 
          edge_id as id,
          from_node_id as from_node,
          to_node_id as to_node,
          relationship_type,
          properties,
          created_date,
          updated_date
        FROM edges 
        WHERE from_node_id IN (${nodeIds.map(() => '?').join(',')})
           AND to_node_id IN (${nodeIds.map(() => '?').join(',')})
        ORDER BY edge_id
      `;
      
      const edgesResult = await executeQuery(edgesQuery, [...nodeIds, ...nodeIds]);
      
      const nodes = nodesResult.rows.map(row => ({
        id: row.ID,
        label: row.LABEL,
        properties: row.PROPERTIES ? JSON.parse(row.PROPERTIES) : {},
        createdDate: row.CREATED_DATE,
        updatedDate: row.UPDATED_DATE
      }));

      const edges = edgesResult.rows.map(row => ({
        id: row.ID,
        from: row.FROM_NODE,
        to: row.TO_NODE,
        relationship: row.RELATIONSHIP_TYPE,
        properties: row.PROPERTIES ? JSON.parse(row.PROPERTIES) : {},
        createdDate: row.CREATED_DATE,
        updatedDate: row.UPDATED_DATE
      }));
      
      return { nodes, edges };
    } catch (error) {
      console.error('Error fetching subgraph:', error);
      throw new Error('Failed to fetch subgraph');
    }
  }

  // Create a new node
  async createNode(nodeData) {
    try {
      const { label, properties } = nodeData;
      const propertiesJson = JSON.stringify(properties || {});
      
      const query = `
        INSERT INTO nodes (label, properties)
        VALUES (:label, :properties)
        RETURNING node_id INTO :id
      `;
      
      const binds = {
        label,
        properties: propertiesJson,
        id: { dir: executeQuery.oracledb?.BIND_OUT, type: executeQuery.oracledb?.NUMBER }
      };
      
      const result = await executeQuery(query, binds);
      const newNodeId = result.outBinds.id[0];
      
      // Fetch and return the created node
      return await this.getNodeById(newNodeId);
    } catch (error) {
      console.error('Error creating node:', error);
      throw new Error('Failed to create node');
    }
  }

  // Get node by ID
  async getNodeById(nodeId) {
    try {
      const query = `
        SELECT 
          node_id as id,
          label,
          properties,
          created_date,
          updated_date
        FROM nodes 
        WHERE node_id = :nodeId
      `;
      
      const result = await executeQuery(query, { nodeId });
      
      if (result.rows.length === 0) {
        return null;
      }
      
      const row = result.rows[0];
      return {
        id: row.ID,
        label: row.LABEL,
        properties: row.PROPERTIES ? JSON.parse(row.PROPERTIES) : {},
        createdDate: row.CREATED_DATE,
        updatedDate: row.UPDATED_DATE
      };
    } catch (error) {
      console.error('Error fetching node by ID:', error);
      throw new Error('Failed to fetch node');
    }
  }

  // Execute custom PGQL query
  async executeCustomQuery(pgqlQuery) {
    try {
      // This would be implemented with Oracle's PGQL support
      // For now, return a placeholder response
      console.log('PGQL Query:', pgqlQuery);
      
      return {
        message: 'Custom PGQL queries will be implemented with full Oracle Graph support',
        query: pgqlQuery,
        results: []
      };
    } catch (error) {
      console.error('Error executing PGQL query:', error);
      throw new Error('Failed to execute PGQL query');
    }
  }

  // Get graph analytics
  async getGraphAnalytics() {
    try {
      // Calculate basic graph metrics
      const nodeCountQuery = 'SELECT COUNT(*) as count FROM nodes';
      const edgeCountQuery = 'SELECT COUNT(*) as count FROM edges';
      const labelCountQuery = 'SELECT label, COUNT(*) as count FROM nodes GROUP BY label ORDER BY count DESC';
      const relationshipCountQuery = 'SELECT relationship_type, COUNT(*) as count FROM edges GROUP BY relationship_type ORDER BY count DESC';
      
      const [nodeCount, edgeCount, labelCounts, relationshipCounts] = await Promise.all([
        executeQuery(nodeCountQuery),
        executeQuery(edgeCountQuery),
        executeQuery(labelCountQuery),
        executeQuery(relationshipCountQuery)
      ]);
      
      return {
        nodeCount: nodeCount.rows[0].COUNT,
        edgeCount: edgeCount.rows[0].COUNT,
        labelDistribution: labelCounts.rows.map(row => ({
          label: row.LABEL,
          count: row.COUNT
        })),
        relationshipDistribution: relationshipCounts.rows.map(row => ({
          relationship: row.RELATIONSHIP_TYPE,
          count: row.COUNT
        })),
        density: edgeCount.rows[0].COUNT / (nodeCount.rows[0].COUNT * (nodeCount.rows[0].COUNT - 1))
      };
    } catch (error) {
      console.error('Error calculating graph analytics:', error);
      throw new Error('Failed to calculate graph analytics');
    }
  }
}

module.exports = new GraphService();
