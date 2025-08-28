# Knowledge Graph Application

A comprehensive full-stack application for creating, visualizing, and analyzing knowledge graphs using Oracle Database's advanced graph capabilities. This application demonstrates the power of Oracle's JSON and Property Graph features for building sophisticated graph-based applications.

![Knowledge Graph Demo](https://via.placeholder.com/800x400?text=Knowledge+Graph+Visualization)

## ✨ Features

### Graph Visualization
- **Interactive Graph Display**: Dynamic, zoomable graph visualization with drag-and-drop functionality
- **Multiple Layout Algorithms**: Force-directed, hierarchical, circular, and custom layouts
- **Node & Edge Styling**: Customizable colors, sizes, and styles based on data properties
- **Filter & Search**: Advanced filtering by node types, relationships, and properties
- **Real-time Updates**: Live graph updates as data changes

### Database Integration
- **Oracle Property Graph**: Native Oracle Database graph support with PGQL queries
- **JSON Document Storage**: Flexible schema-less property storage using Oracle JSON
- **Advanced Indexing**: Optimized queries with functional JSON indexes
- **Connection Pooling**: Efficient database connection management
- **Transaction Support**: ACID compliance for data integrity

### API & Analytics
- **RESTful API**: Complete CRUD operations for nodes and relationships
- **Graph Analytics**: Centrality measures, community detection, path finding
- **Custom Queries**: Support for complex PGQL and SQL queries
- **Performance Metrics**: Query timing and graph statistics
- **Bulk Operations**: Efficient batch processing for large datasets

### Modern Frontend
- **React TypeScript**: Type-safe, modern React application
- **Material-UI**: Professional, responsive user interface
- **Real-time Sync**: Live updates between database and visualization
- **Export Capabilities**: Save graphs as images or export data
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │   Express API   │    │ Oracle Database │
│  (Port 3000)    │◄──►│  (Port 5000)    │◄──►│   Property Graph│
│                 │    │                 │    │   JSON Storage  │
│ • Graph Viz     │    │ • REST Endpoints│    │ • PGQL Queries  │
│ • Material-UI   │    │ • Graph Analytics│   │ • JSON Indexes  │
│ • TypeScript    │    │ • Oracle Client │    │ • Connection Pool│
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Technologies

### Frontend Stack
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript 4.9+** - Type safety and enhanced developer experience
- **Material-UI v5** - Professional React component library
- **Vis.js Network** - High-performance graph visualization
- **Axios** - HTTP client for API communication
- **React Router** - Client-side routing

### Backend Stack
- **Node.js 18+** - JavaScript runtime environment
- **Express 4** - Fast, unopinionated web framework
- **Oracle Database Driver** - Native Oracle connectivity
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger
- **CORS** - Cross-origin resource sharing

### Database
- **Oracle Database 19c+** - Enterprise database with graph features
- **JSON Document Store** - Schema-flexible property storage
- **Property Graph** - Native graph data model
- **PGQL** - Property Graph Query Language
- **Spatial & Graph Analytics** - Advanced graph algorithms

## 📋 Prerequisites

Before setting up the Knowledge Graph Application, ensure you have:

- **Node.js 18.0+** and **npm 8.0+**
- **Oracle Database 19c or later** (Enterprise, Standard, or Express Edition)
- **Oracle Instant Client** (for Node.js driver)
- **Git** for version control
- **VS Code** or similar IDE (recommended)

### Oracle Database Options

1. **Oracle Database XE (Express Edition)** - Free, lightweight version
2. **Oracle Database on Docker** - Containerized database
3. **Oracle Autonomous Database** - Cloud-based managed service
4. **Local Oracle Installation** - Full local database installation

## ⚡ Quick Start

### 1. Clone and Setup

```bash
# Clone the repository
git clone https://github.com/pecannata/GraphViz.git
cd GraphViz

# Install dependencies
npm install

# Copy environment configuration
cp .env.example .env
```

### 2. Database Setup

```bash
# Connect to Oracle Database as SYSTEM or DBA user
sqlplus system/password@localhost:1521/xe

# Run database setup script
@scripts/setup_database.sql

# Insert sample data (optional)
@scripts/insert_sample_data.sql

# Create utility views and functions
@scripts/database_utils.sql
```

### 3. Configuration

Edit `.env` file with your database credentials:

```env
# Database Configuration
DB_USER=kg_user
DB_PASSWORD=your_password
DB_CONNECTION_STRING=localhost:1521/xe

# Server Configuration
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### 4. Run Application

```bash
# Start backend server (runs on port 5000)
cd backend && npm start

# In another terminal, start frontend (runs on port 3000)
cd frontend && npm start
```

### 5. Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Documentation**: http://localhost:5000/api/docs
- **Health Check**: http://localhost:5000/health

## 📖 Detailed Setup Guide

### Oracle Database Installation

#### Option 1: Oracle XE (Recommended for Development)

1. Download Oracle XE from [Oracle Downloads](https://www.oracle.com/database/technologies/xe-downloads.html)
2. Install following the installation wizard
3. Set ORACLE_HOME and update PATH environment variables
4. Start the database service

```bash
# Start Oracle XE (Windows)
net start OracleServiceXE

# Start Oracle XE (Linux/Mac)
sudo service oracle-xe start
```

#### Option 2: Oracle Database on Docker

```bash
# Pull Oracle XE Docker image
docker pull container-registry.oracle.com/database/express:21.3.0-xe

# Run Oracle XE container
docker run --name oracle-xe \
  -p 1521:1521 -p 5500:5500 \
  -e ORACLE_PWD=YourPassword123 \
  -v oracle-data:/opt/oracle/oradata \
  container-registry.oracle.com/database/express:21.3.0-xe
```

### Oracle Instant Client Setup

The Node.js Oracle driver requires Oracle Instant Client:

#### Windows
1. Download Instant Client from [Oracle Downloads](https://www.oracle.com/database/technologies/instant-client/downloads.html)
2. Extract to `C:\instantclient_21_8`
3. Add to PATH environment variable

#### Linux/macOS
```bash
# Ubuntu/Debian
sudo apt-get install libaio1
wget https://download.oracle.com/otn_software/linux/instantclient/218000/instantclient-basic-linux.x64-21.8.0.0.0dbru.zip
unzip instantclient-basic-linux.x64-21.8.0.0.0dbru.zip
sudo mv instantclient_21_8 /opt/oracle/
echo 'export LD_LIBRARY_PATH=/opt/oracle/instantclient_21_8:$LD_LIBRARY_PATH' >> ~/.bashrc
source ~/.bashrc

# macOS
brew install instantclient
```

## 🎯 Usage Examples

### Basic Operations

```javascript
// Create a new node
POST /api/nodes
{
  "label": "Person",
  "properties": {
    "name": "John Doe",
    "title": "Software Engineer",
    "department": "Engineering"
  }
}

// Create a relationship
POST /api/edges
{
  "from_node_id": 1,
  "to_node_id": 2,
  "relationship_type": "WORKS_FOR",
  "properties": {
    "since": "2023-01-15",
    "role": "Senior Developer"
  }
}

// Query nodes by label
GET /api/nodes?label=Person&limit=10

// Get node relationships
GET /api/nodes/1/relationships
```

### Advanced Queries

```javascript
// Custom SQL query
POST /api/query
{
  "query": "SELECT n.node_id, JSON_VALUE(n.properties, '$.name') as name, COUNT(e.edge_id) as connection_count FROM nodes n LEFT JOIN edges e ON n.node_id = e.from_node_id GROUP BY n.node_id, JSON_VALUE(n.properties, '$.name') ORDER BY connection_count DESC"
}

// Graph analytics
GET /api/analytics/centrality?type=betweenness
GET /api/analytics/communities
GET /api/analytics/shortest-path?from=1&to=5
```

## 📊 Sample Data

The application includes comprehensive sample data representing:

- **Organizational Structure**: Employees, departments, companies
- **Project Management**: Projects, assignments, roles
- **Skills & Competencies**: Technical skills, certifications
- **Locations**: Offices, buildings, geographical data
- **Relationships**: Reports-to, collaborations, mentoring

This sample data demonstrates various graph patterns and relationship types commonly found in enterprise applications.

## 🔍 API Documentation

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/nodes` | List all nodes |
| POST | `/api/nodes` | Create new node |
| GET | `/api/nodes/:id` | Get specific node |
| PUT | `/api/nodes/:id` | Update node |
| DELETE | `/api/nodes/:id` | Delete node |
| GET | `/api/edges` | List all edges |
| POST | `/api/edges` | Create new edge |
| GET | `/api/graph` | Get full graph data |
| GET | `/api/graph/subgraph` | Get filtered subgraph |

### Analytics Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/metrics` | Graph statistics |
| GET | `/api/analytics/centrality` | Centrality measures |
| GET | `/api/analytics/communities` | Community detection |
| GET | `/api/analytics/paths` | Shortest paths |
| POST | `/api/analytics/custom` | Custom analytics |

### Query Parameters

Most endpoints support filtering and pagination:

- `limit`: Maximum results (default: 100)
- `offset`: Skip results (default: 0)
- `label`: Filter by node label
- `relationship_type`: Filter by edge type
- `properties`: JSON property filters
- `sort`: Sort field and direction

## 🎨 Frontend Components

### Graph Visualization

- **GraphVisualization**: Main graph display component
- **NodeDetailPanel**: Shows detailed node information
- **FilterPanel**: Advanced filtering interface
- **LayoutControls**: Graph layout and styling options
- **SearchBar**: Global search across nodes and edges

### Data Management

- **NodeEditor**: Create and edit nodes
- **RelationshipEditor**: Manage relationships
- **BulkImport**: Import data from CSV/JSON
- **Export**: Download graph data or images

### Analytics Dashboard

- **MetricsPanel**: Graph statistics and KPIs
- **CentralityChart**: Node importance visualization
- **CommunityView**: Community detection results
- **PathFinder**: Shortest path visualization

## 🛠️ Development

### Project Structure

```
knowledge-graph-app/
├── frontend/                 # React TypeScript application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API client services
│   │   ├── types/          # TypeScript type definitions
│   │   ├── utils/          # Utility functions
│   │   └── App.tsx         # Main application component
│   ├── package.json        # Frontend dependencies
│   └── tsconfig.json       # TypeScript configuration
├── backend/                  # Node.js Express API
│   ├── config/             # Database and app configuration
│   ├── controllers/        # Route controllers
│   ├── services/           # Business logic services
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   ├── utils/              # Utility functions
│   ├── server.js           # Main server file
│   └── package.json        # Backend dependencies
├── scripts/                  # Database setup scripts
│   ├── setup_database.sql  # Initial schema creation
│   ├── insert_sample_data.sql # Sample data insertion
│   └── database_utils.sql  # Utility views and functions
├── docs/                     # Additional documentation
├── .env.example             # Environment configuration template
├── .gitignore              # Git ignore patterns
├── package.json            # Root package configuration
└── README.md               # This file
```

### Available Scripts

```bash
# Install dependencies
npm install

# Development
cd backend && npm start      # Start backend server
cd frontend && npm start     # Start frontend app

# Building
cd frontend && npm run build # Build React app for production

# Testing
cd backend && npm test       # Run backend tests
cd frontend && npm test      # Run frontend tests

# Database
sqlplus system/password@localhost:1521/xe @scripts/setup_database.sql
sqlplus kg_user/password@localhost:1521/xe @scripts/insert_sample_data.sql
```

## 🧪 Testing

The application includes comprehensive testing:

### Backend Testing
- **Jest**: Unit and integration testing
- **Supertest**: HTTP endpoint testing
- **Oracle Test Database**: Isolated test environment

### Frontend Testing
- **Jest**: Unit testing framework
- **React Testing Library**: Component testing utilities
- **Mock Service Worker**: API mocking for tests

## 🚀 Deployment

### Production Build

```bash
# Build frontend for production
cd frontend && npm run build

# The built files will be in frontend/build/
# Configure backend to serve static files from this directory
```

### Environment Setup

1. **Database**: Set up Oracle Database in production environment
2. **Environment Variables**: Configure production `.env` file
3. **Security**: Update JWT secrets, enable HTTPS, configure CORS
4. **Performance**: Tune database connection pools, enable caching
5. **Monitoring**: Set up logging, health checks, metrics collection

## 🔒 Security Considerations

- **Database Security**: Use dedicated user accounts with minimal privileges
- **API Security**: Implement rate limiting, input validation, SQL injection prevention
- **Authentication**: JWT tokens for API access (ready for implementation)
- **HTTPS**: Enable SSL/TLS in production
- **Environment Variables**: Keep secrets out of code repository
- **CORS**: Configure appropriate origin restrictions

## 📈 Performance Optimization

### Database Performance
- **Indexes**: Functional indexes on JSON properties
- **Connection Pooling**: Optimized pool size for workload
- **Query Optimization**: Efficient SQL and JSON queries
- **Caching**: In-memory caching strategies

### Frontend Performance
- **Code Splitting**: Lazy loading for large components
- **Virtualization**: Handle large graphs efficiently
- **Memoization**: Optimize React re-renders
- **Bundle Optimization**: Tree shaking and minification

## 🤝 Contributing

We welcome contributions! Please read our contributing guidelines:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** changes: `git commit -m 'Add amazing feature'`
4. **Push** to branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### Development Guidelines

- Write comprehensive tests for new features
- Follow existing code style and conventions
- Update documentation for API changes
- Ensure all tests pass before submitting PR
- Include relevant issue numbers in commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Oracle Corporation** for database technology and documentation
- **React Team** for the excellent frontend framework
- **Vis.js Community** for graph visualization capabilities
- **Material-UI Team** for beautiful React components
- **Node.js Community** for backend runtime and ecosystem

## 📞 Support

If you encounter issues or have questions:

1. **Check Documentation**: Review this README and inline code comments
2. **Search Issues**: Look for existing GitHub issues
3. **Create Issue**: Open a new issue with detailed description
4. **Community**: Join discussions in GitHub Discussions
5. **Email**: Contact maintainers for urgent issues

## 🗺️ Roadmap

### Short Term (v1.1)
- [ ] User authentication and authorization
- [ ] Advanced graph algorithms (PageRank, clustering)
- [ ] CSV/Excel data import functionality
- [ ] Graph export in multiple formats
- [ ] Performance monitoring dashboard

### Medium Term (v1.2)
- [ ] Real-time collaborative editing
- [ ] Advanced visualization options
- [ ] REST API versioning
- [ ] Database migration tools
- [ ] Comprehensive logging system

### Long Term (v2.0)
- [ ] GraphQL API support
- [ ] Machine learning integration
- [ ] Mobile application
- [ ] Multi-tenant architecture
- [ ] Advanced security features

---

**Happy graphing!** 🎉

## Author

Phil Cannata - Oracle Database Solutions

For more information about Oracle Database graph capabilities, visit the [Oracle Graph Developer Portal](https://docs.oracle.com/en/database/oracle/property-graph/).
