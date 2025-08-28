import React, { useCallback, useEffect, useState } from 'react';
import {
  ReactFlow,
  Node as FlowNode,
  Edge as FlowEdge,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  Connection,
  ConnectionMode,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Box } from '@mui/material';
import { GraphVisualizationProps, Node, Edge } from '../types/graph';

// Custom node colors based on label
const getNodeColor = (label: string): string => {
  const colors: Record<string, string> = {
    'Person': '#4CAF50',
    'Company': '#2196F3', 
    'Department': '#FF9800',
    'Project': '#9C27B0',
    'Skill': '#F44336',
    'Location': '#607D8B',
  };
  return colors[label] || '#9E9E9E';
};

// Custom edge colors based on relationship
const getEdgeColor = (relationship: string): string => {
  const colors: Record<string, string> = {
    'WORKS_FOR': '#4CAF50',
    'MANAGES': '#FF9800',
    'REPORTS_TO': '#2196F3',
    'COLLABORATES_WITH': '#9C27B0',
    'HAS_SKILL': '#F44336',
    'LOCATED_IN': '#607D8B',
  };
  return colors[relationship] || '#999999';
};

const GraphVisualization: React.FC<GraphVisualizationProps> = ({ 
  data, 
  onNodeSelect,
  width = 800,
  height = 600
}) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Convert our graph data to React Flow format
  useEffect(() => {
    const flowNodes: FlowNode[] = data.nodes.map((node: Node) => ({
      id: String(node.id),
      position: { 
        x: node.x || Math.random() * 500, 
        y: node.y || Math.random() * 500 
      },
      data: { 
        label: `${node.label}: ${node.properties.name || node.id}`,
        originalNode: node
      },
      style: {
        background: getNodeColor(node.label),
        border: '2px solid #222138',
        borderRadius: '8px',
        color: '#fff',
        fontSize: '12px',
        padding: '8px',
        minWidth: '100px',
        textAlign: 'center',
      },
      type: 'default',
    }));

    const flowEdges: FlowEdge[] = data.edges.map((edge: Edge) => ({
      id: String(edge.id),
      source: String(edge.from),
      target: String(edge.to),
      label: edge.relationship,
      style: {
        stroke: getEdgeColor(edge.relationship),
        strokeWidth: 2,
      },
      labelStyle: {
        fontSize: '10px',
        fontWeight: 'bold',
      },
      data: { originalEdge: edge },
      type: 'default',
    }));

    setNodes(flowNodes);
    setEdges(flowEdges);
  }, [data, setNodes, setEdges]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback(
    (event: React.MouseEvent, node: FlowNode) => {
      if (onNodeSelect && node.data.originalNode) {
        onNodeSelect(node.data.originalNode);
      }
    },
    [onNodeSelect]
  );

  return (
    <Box sx={{ width: '100%', height: '100%', minHeight: '400px' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        connectionMode={ConnectionMode.Loose}
        fitView
        attributionPosition="bottom-left"
      >
        <Controls />
        <MiniMap 
          style={{
            height: 120,
            backgroundColor: '#f8f9fa',
          }}
          zoomable
          pannable
        />
        <Background 
          variant="lines" 
          gap={20} 
          size={1} 
          color="#e1e5e9" 
        />
      </ReactFlow>
    </Box>
  );
};

export default GraphVisualization;
