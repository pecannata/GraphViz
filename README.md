# Knowledge Graph Application

A comprehensive knowledge graph visualization application built with React frontend and Node.js backend, integrated with Oracle database for robust data management and graph query capabilities.

## Features

- **Interactive Graph Visualization**: Dynamic, interactive graph visualization using D3.js and React Flow
- **Oracle Database Integration**: Leverages Oracle database's powerful graph query capabilities
- **Real-time Data**: Live data updates and graph interactions
- **Responsive Design**: Modern, responsive UI built with Material-UI
- **RESTful API**: Comprehensive backend API for graph data management
- **Graph Analytics**: Built-in analytics and graph algorithms

## Architecture

```
knowledge-graph-app/
├── backend/          # Node.js Express server
│   ├── controllers/  # API route controllers
│   ├── models/      # Data models
│   ├── routes/      # API routes
│   ├── services/    # Business logic services
│   └── utils/       # Utility functions
├── frontend/        # React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   ├── utils/       # Utility functions
│   │   └── styles/      # CSS and styling
│   └── public/      # Static assets
└── scripts/         # Database and utility scripts
```

## Prerequisites

- Node.js 16.0.0 or higher
- npm 8.0.0 or higher
- Oracle Database 19c or higher
- Oracle Instant Client

## Installation

1. Clone the repository:
```bash
git clone https://github.com/pecannata/GraphViz.git
cd GraphViz
```

2. Install all dependencies:
```bash
npm run install:all
```

3. Set up environment variables:
```bash
# Copy environment template files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

4. Configure your Oracle database connection in `backend/.env`
5. Run database setup scripts in `scripts/` directory

## Usage

### Development Mode

Start both backend and frontend in development mode:
```bash
npm run dev
```

Or run them separately:
```bash
# Backend only
npm run dev:backend

# Frontend only
npm run dev:frontend
```

### Production Build

Build the frontend for production:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## API Endpoints

### Graph Data
- `GET /api/graph/nodes` - Get all nodes
- `GET /api/graph/edges` - Get all edges
- `GET /api/graph/subgraph/:nodeId` - Get subgraph around a node
- `POST /api/graph/query` - Execute custom graph query

### Analytics
- `GET /api/analytics/centrality` - Calculate node centrality measures
- `GET /api/analytics/communities` - Detect communities in graph
- `GET /api/analytics/paths/:from/:to` - Find shortest paths

## Database Schema

The application uses Oracle's property graph features:
- **Nodes**: Represent entities in the knowledge graph
- **Edges**: Represent relationships between entities
- **Properties**: Key-value pairs attached to nodes and edges

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## Technologies Used

### Backend
- Node.js
- Express.js
- Oracle Database Driver (node-oracledb)
- JWT for authentication
- Helmet for security
- CORS for cross-origin requests

### Frontend
- React 18+
- TypeScript
- Material-UI (MUI)
- D3.js for graph visualization
- React Flow for interactive diagrams
- Axios for API calls
- React Query for data fetching

## License

MIT License - see LICENSE file for details

## Author

Phil Cannata - Oracle Database Solutions

## Support

For questions and support, please open an issue on GitHub or contact the development team.
