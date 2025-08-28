export interface Node {
  id: number | string;
  label: string;
  properties: Record<string, any>;
  x?: number;
  y?: number;
  color?: string;
  size?: number;
}

export interface Edge {
  id: number | string;
  from: number | string;
  to: number | string;
  relationship: string;
  properties?: Record<string, any>;
  color?: string;
  width?: number;
}

export interface GraphData {
  nodes: Node[];
  edges: Edge[];
}

export interface GraphVisualizationProps {
  data: GraphData;
  onNodeSelect?: (node: Node) => void;
  onEdgeSelect?: (edge: Edge) => void;
  width?: number;
  height?: number;
}

export interface NodeDetailsProps {
  node: Node | null;
}

export interface GraphControlsProps {
  onRefresh: () => void;
  onReset?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface GraphQuery {
  query: string;
  parameters?: Record<string, any>;
}

export interface GraphAnalytics {
  centrality: Record<string, number>;
  communities: string[][];
  diameter: number;
  avgPathLength: number;
}
