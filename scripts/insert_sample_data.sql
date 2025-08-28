-- Sample Data for Knowledge Graph Application
-- This script inserts comprehensive sample data for testing and demonstration

-- Connect as kg_user (make sure you've run setup_database.sql first)

-- Clear existing data
DELETE FROM edges;
DELETE FROM nodes;

-- Reset sequences
ALTER SEQUENCE nodes_node_id_seq RESTART WITH 1;
ALTER SEQUENCE edges_edge_id_seq RESTART WITH 1;

-- Insert Person nodes
INSERT INTO nodes (label, properties) VALUES 
('Person', '{"name": "John Smith", "age": 35, "department": "Engineering", "title": "Senior Software Engineer", "email": "john.smith@techcorp.com"}');

INSERT INTO nodes (label, properties) VALUES 
('Person', '{"name": "Sarah Johnson", "age": 29, "department": "Marketing", "title": "Marketing Manager", "email": "sarah.johnson@techcorp.com"}');

INSERT INTO nodes (label, properties) VALUES 
('Person', '{"name": "Mike Chen", "age": 42, "department": "Engineering", "title": "Engineering Director", "email": "mike.chen@techcorp.com"}');

INSERT INTO nodes (label, properties) VALUES 
('Person', '{"name": "Lisa Williams", "age": 31, "department": "HR", "title": "HR Business Partner", "email": "lisa.williams@techcorp.com"}');

INSERT INTO nodes (label, properties) VALUES 
('Person', '{"name": "David Rodriguez", "age": 27, "department": "Engineering", "title": "Junior Developer", "email": "david.rodriguez@techcorp.com"}');

-- Insert Company nodes
INSERT INTO nodes (label, properties) VALUES 
('Company', '{"name": "TechCorp Solutions", "industry": "Technology", "founded": 2010, "employees": 250, "location": "San Francisco, CA"}');

INSERT INTO nodes (label, properties) VALUES 
('Company', '{"name": "DataViz Inc", "industry": "Analytics", "founded": 2015, "employees": 50, "location": "Austin, TX"}');

-- Insert Department nodes
INSERT INTO nodes (label, properties) VALUES 
('Department', '{"name": "Engineering", "budget": 2500000, "headCount": 45, "location": "Building A, Floor 3"}');

INSERT INTO nodes (label, properties) VALUES 
('Department', '{"name": "Marketing", "budget": 800000, "headCount": 12, "location": "Building B, Floor 2"}');

INSERT INTO nodes (label, properties) VALUES 
('Department', '{"name": "Human Resources", "budget": 400000, "headCount": 8, "location": "Building A, Floor 1"}');

-- Insert Project nodes
INSERT INTO nodes (label, properties) VALUES 
('Project', '{"name": "Knowledge Graph Platform", "status": "Active", "startDate": "2024-01-15", "budget": 500000, "priority": "High"}');

INSERT INTO nodes (label, properties) VALUES 
('Project', '{"name": "Customer Analytics Dashboard", "status": "Planning", "startDate": "2024-03-01", "budget": 300000, "priority": "Medium"}');

INSERT INTO nodes (label, properties) VALUES 
('Project', '{"name": "Employee Portal Redesign", "status": "Completed", "startDate": "2023-06-01", "endDate": "2024-01-15", "budget": 200000, "priority": "Low"}');

-- Insert Skill nodes
INSERT INTO nodes (label, properties) VALUES 
('Skill', '{"name": "Oracle Database", "category": "Database", "level": "Expert", "inDemand": true}');

INSERT INTO nodes (label, properties) VALUES 
('Skill', '{"name": "React Development", "category": "Frontend", "level": "Advanced", "inDemand": true}');

INSERT INTO nodes (label, properties) VALUES 
('Skill', '{"name": "Node.js", "category": "Backend", "level": "Advanced", "inDemand": true}');

INSERT INTO nodes (label, properties) VALUES 
('Skill', '{"name": "Data Visualization", "category": "Analytics", "level": "Intermediate", "inDemand": true}');

-- Insert Location nodes
INSERT INTO nodes (label, properties) VALUES 
('Location', '{"name": "San Francisco Office", "address": "123 Tech Street, San Francisco, CA 94105", "capacity": 300, "type": "Headquarters"}');

INSERT INTO nodes (label, properties) VALUES 
('Location', '{"name": "Austin Office", "address": "456 Innovation Blvd, Austin, TX 78701", "capacity": 100, "type": "Branch"}');

COMMIT;

-- Insert relationships (edges)

-- Employee-Company relationships
INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(1, 6, 'WORKS_FOR', '{"startDate": "2020-03-15", "position": "Senior Software Engineer", "salary": 120000}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(2, 6, 'WORKS_FOR', '{"startDate": "2021-07-01", "position": "Marketing Manager", "salary": 95000}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(3, 6, 'WORKS_FOR', '{"startDate": "2018-01-10", "position": "Engineering Director", "salary": 180000}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(4, 6, 'WORKS_FOR', '{"startDate": "2019-11-20", "position": "HR Business Partner", "salary": 85000}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(5, 6, 'WORKS_FOR', '{"startDate": "2023-02-01", "position": "Junior Developer", "salary": 75000}');

-- Employee-Department relationships  
INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(1, 8, 'BELONGS_TO', '{"role": "Individual Contributor", "since": "2020-03-15"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(2, 9, 'BELONGS_TO', '{"role": "Manager", "since": "2021-07-01"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(3, 8, 'MANAGES', '{"since": "2018-01-10", "teamSize": 45}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(4, 10, 'BELONGS_TO', '{"role": "Business Partner", "since": "2019-11-20"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(5, 8, 'BELONGS_TO', '{"role": "Individual Contributor", "since": "2023-02-01"}');

-- Employee reporting relationships
INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(1, 3, 'REPORTS_TO', '{"since": "2020-03-15", "frequency": "Weekly 1:1"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(5, 1, 'REPORTS_TO', '{"since": "2023-02-01", "frequency": "Bi-weekly 1:1"}');

-- Project assignments
INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(1, 11, 'ASSIGNED_TO', '{"role": "Lead Developer", "allocation": 0.8, "since": "2024-01-15"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(3, 11, 'MANAGES', '{"role": "Project Sponsor", "since": "2024-01-15"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(5, 11, 'ASSIGNED_TO', '{"role": "Developer", "allocation": 1.0, "since": "2024-02-01"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(2, 12, 'ASSIGNED_TO', '{"role": "Project Manager", "allocation": 0.6, "since": "2024-03-01"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(4, 13, 'ASSIGNED_TO', '{"role": "HR Lead", "allocation": 0.3, "since": "2023-06-01"}');

-- Skills relationships
INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(1, 14, 'HAS_SKILL', '{"level": "Expert", "yearsExperience": 8, "certified": true}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(1, 15, 'HAS_SKILL', '{"level": "Advanced", "yearsExperience": 5, "certified": false}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(1, 16, 'HAS_SKILL', '{"level": "Advanced", "yearsExperience": 6, "certified": false}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(3, 14, 'HAS_SKILL', '{"level": "Expert", "yearsExperience": 12, "certified": true}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(5, 15, 'HAS_SKILL', '{"level": "Intermediate", "yearsExperience": 2, "certified": false}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(5, 16, 'HAS_SKILL', '{"level": "Beginner", "yearsExperience": 1, "certified": false}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(2, 17, 'HAS_SKILL', '{"level": "Advanced", "yearsExperience": 4, "certified": false}');

-- Location relationships
INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(6, 18, 'LOCATED_IN', '{"since": "2010-01-01", "type": "Headquarters"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(7, 19, 'LOCATED_IN', '{"since": "2018-05-01", "type": "Branch Office"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(8, 18, 'LOCATED_IN', '{"floor": 3, "building": "A"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(9, 18, 'LOCATED_IN', '{"floor": 2, "building": "B"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(10, 18, 'LOCATED_IN', '{"floor": 1, "building": "A"}');

-- Collaboration relationships
INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(1, 2, 'COLLABORATES_WITH', '{"project": "Knowledge Graph Platform", "frequency": "Daily", "since": "2024-01-15"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(1, 5, 'MENTORS', '{"since": "2023-02-01", "area": "Technical Skills", "frequency": "Weekly"}');

INSERT INTO edges (from_node_id, to_node_id, relationship_type, properties) VALUES 
(3, 4, 'COLLABORATES_WITH', '{"area": "Hiring", "frequency": "Monthly", "since": "2019-11-20"}');

COMMIT;

-- Verify the data
SELECT 'Nodes created: ' || COUNT(*) as status FROM nodes;
SELECT 'Edges created: ' || COUNT(*) as status FROM edges;

-- Show sample of the data
SELECT 'Sample Nodes:' as info FROM dual;
SELECT node_id, label, JSON_VALUE(properties, '$.name') as name FROM nodes WHERE rownum <= 5;

SELECT 'Sample Edges:' as info FROM dual;
SELECT 
  e.edge_id, 
  e.relationship_type,
  n1.JSON_VALUE(n1.properties, '$.name') as from_name,
  n2.JSON_VALUE(n2.properties, '$.name') as to_name
FROM edges e
JOIN nodes n1 ON e.from_node_id = n1.node_id
JOIN nodes n2 ON e.to_node_id = n2.node_id
WHERE rownum <= 5;

PROMPT 'Sample data insertion completed!'
PROMPT 'You can now test the knowledge graph application with this data.'
