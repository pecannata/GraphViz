-- Database Utility Scripts for Knowledge Graph Application
-- Collection of useful queries and maintenance operations

-- =============================================================================
-- UTILITY VIEWS
-- =============================================================================

-- Create a view for easier node browsing with JSON properties
CREATE OR REPLACE VIEW v_nodes_readable AS
SELECT 
    node_id,
    label,
    JSON_VALUE(properties, '$.name') as name,
    JSON_VALUE(properties, '$.title') as title,
    JSON_VALUE(properties, '$.department') as department,
    JSON_VALUE(properties, '$.email') as email,
    JSON_VALUE(properties, '$.status') as status,
    properties as full_properties,
    created_at,
    updated_at
FROM nodes;

-- Create a view for easier relationship browsing
CREATE OR REPLACE VIEW v_edges_readable AS
SELECT 
    e.edge_id,
    e.relationship_type,
    n1.JSON_VALUE(n1.properties, '$.name') as from_name,
    n1.label as from_label,
    n2.JSON_VALUE(n2.properties, '$.name') as to_name,
    n2.label as to_label,
    e.properties as edge_properties,
    e.created_at
FROM edges e
JOIN nodes n1 ON e.from_node_id = n1.node_id
JOIN nodes n2 ON e.to_node_id = n2.node_id;

-- Create a view for graph statistics
CREATE OR REPLACE VIEW v_graph_stats AS
SELECT 
    'Nodes' as entity_type,
    COUNT(*) as total_count
FROM nodes
UNION ALL
SELECT 
    'Edges' as entity_type,
    COUNT(*) as total_count
FROM edges
UNION ALL
SELECT 
    'Node Labels' as entity_type,
    COUNT(DISTINCT label) as total_count
FROM nodes
UNION ALL
SELECT 
    'Relationship Types' as entity_type,
    COUNT(DISTINCT relationship_type) as total_count
FROM edges;

-- =============================================================================
-- COMMON QUERIES
-- =============================================================================

-- Query: Find all nodes by label
-- Usage: Replace 'Person' with desired label
/*
SELECT * FROM v_nodes_readable WHERE label = 'Person';
*/

-- Query: Find all relationships of a specific type
-- Usage: Replace 'WORKS_FOR' with desired relationship type
/*
SELECT * FROM v_edges_readable WHERE relationship_type = 'WORKS_FOR';
*/

-- Query: Find all connections for a specific person
-- Usage: Replace 'John Smith' with the desired person's name
/*
SELECT 
    'Outgoing' as direction,
    relationship_type,
    to_name as connected_to,
    to_label as connected_type
FROM v_edges_readable 
WHERE from_name = 'John Smith'
UNION ALL
SELECT 
    'Incoming' as direction,
    relationship_type,
    from_name as connected_to,
    from_label as connected_type
FROM v_edges_readable 
WHERE to_name = 'John Smith';
*/

-- Query: Find shortest path between two nodes (simple 2-hop example)
-- This is a simplified version - for complex paths, consider using Oracle's graph features
/*
WITH direct_path AS (
    -- Direct connections
    SELECT 
        1 as hop_count,
        from_node_id as start_node,
        to_node_id as end_node,
        relationship_type as path
    FROM edges
    WHERE from_node_id = :start_id AND to_node_id = :end_id
    
    UNION ALL
    
    -- 2-hop paths
    SELECT 
        2 as hop_count,
        e1.from_node_id as start_node,
        e2.to_node_id as end_node,
        e1.relationship_type || ' -> ' || e2.relationship_type as path
    FROM edges e1
    JOIN edges e2 ON e1.to_node_id = e2.from_node_id
    WHERE e1.from_node_id = :start_id AND e2.to_node_id = :end_id
)
SELECT * FROM direct_path ORDER BY hop_count LIMIT 1;
*/

-- =============================================================================
-- ANALYTICS QUERIES
-- =============================================================================

-- Query: Node degree (number of connections)
CREATE OR REPLACE VIEW v_node_degrees AS
SELECT 
    n.node_id,
    n.label,
    JSON_VALUE(n.properties, '$.name') as name,
    COALESCE(out_degree, 0) as out_degree,
    COALESCE(in_degree, 0) as in_degree,
    COALESCE(out_degree, 0) + COALESCE(in_degree, 0) as total_degree
FROM nodes n
LEFT JOIN (
    SELECT from_node_id, COUNT(*) as out_degree
    FROM edges
    GROUP BY from_node_id
) out_deg ON n.node_id = out_deg.from_node_id
LEFT JOIN (
    SELECT to_node_id, COUNT(*) as in_degree
    FROM edges
    GROUP BY to_node_id
) in_deg ON n.node_id = in_deg.to_node_id;

-- Query: Most connected nodes
/*
SELECT * FROM v_node_degrees ORDER BY total_degree DESC LIMIT 10;
*/

-- Query: Relationship type frequency
CREATE OR REPLACE VIEW v_relationship_stats AS
SELECT 
    relationship_type,
    COUNT(*) as frequency,
    ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 2) as percentage
FROM edges
GROUP BY relationship_type
ORDER BY frequency DESC;

-- Query: Find nodes with specific property values
-- Example: Find all people in Engineering department
/*
SELECT * FROM nodes 
WHERE label = 'Person' 
AND JSON_VALUE(properties, '$.department') = 'Engineering';
*/

-- Query: Find all skills for a person
/*
SELECT 
    p.name as person_name,
    s.name as skill_name,
    JSON_VALUE(e.properties, '$.level') as skill_level,
    JSON_VALUE(e.properties, '$.yearsExperience') as years_experience
FROM v_nodes_readable p
JOIN edges e ON p.node_id = e.from_node_id
JOIN v_nodes_readable s ON e.to_node_id = s.node_id
WHERE p.label = 'Person' 
AND s.label = 'Skill'
AND e.relationship_type = 'HAS_SKILL'
AND p.name = 'John Smith';
*/

-- =============================================================================
-- MAINTENANCE OPERATIONS
-- =============================================================================

-- Function to clean up orphaned edges (edges pointing to non-existent nodes)
CREATE OR REPLACE PROCEDURE cleanup_orphaned_edges AS
BEGIN
    DELETE FROM edges 
    WHERE from_node_id NOT IN (SELECT node_id FROM nodes)
       OR to_node_id NOT IN (SELECT node_id FROM nodes);
    
    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Orphaned edges cleanup completed');
END;
/

-- Function to update node timestamps
CREATE OR REPLACE PROCEDURE update_node_timestamp(p_node_id IN NUMBER) AS
BEGIN
    UPDATE nodes 
    SET updated_at = SYSTIMESTAMP 
    WHERE node_id = p_node_id;
    
    COMMIT;
END;
/

-- Function to get node statistics
CREATE OR REPLACE FUNCTION get_graph_summary RETURN VARCHAR2 AS
    v_result VARCHAR2(4000);
    v_node_count NUMBER;
    v_edge_count NUMBER;
    v_label_count NUMBER;
    v_rel_count NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_node_count FROM nodes;
    SELECT COUNT(*) INTO v_edge_count FROM edges;
    SELECT COUNT(DISTINCT label) INTO v_label_count FROM nodes;
    SELECT COUNT(DISTINCT relationship_type) INTO v_rel_count FROM edges;
    
    v_result := 'Graph Summary: ' || v_node_count || ' nodes, ' || 
                v_edge_count || ' edges, ' || v_label_count || ' node types, ' ||
                v_rel_count || ' relationship types';
    
    RETURN v_result;
END;
/

-- =============================================================================
-- INDEX CREATION FOR PERFORMANCE
-- =============================================================================

-- Indexes for better query performance
CREATE INDEX idx_nodes_label ON nodes(label);
CREATE INDEX idx_edges_relationship_type ON edges(relationship_type);
CREATE INDEX idx_edges_from_node ON edges(from_node_id);
CREATE INDEX idx_edges_to_node ON edges(to_node_id);

-- JSON functional indexes for common property searches
CREATE INDEX idx_nodes_name ON nodes(JSON_VALUE(properties, '$.name'));
CREATE INDEX idx_nodes_department ON nodes(JSON_VALUE(properties, '$.department'));
CREATE INDEX idx_nodes_status ON nodes(JSON_VALUE(properties, '$.status'));

-- =============================================================================
-- SAMPLE USAGE EXAMPLES
-- =============================================================================

-- Example 1: Get all employees in Engineering department
/*
SELECT 
    JSON_VALUE(properties, '$.name') as employee_name,
    JSON_VALUE(properties, '$.title') as job_title,
    JSON_VALUE(properties, '$.email') as email
FROM nodes 
WHERE label = 'Person' 
AND JSON_VALUE(properties, '$.department') = 'Engineering';
*/

-- Example 2: Find all projects a person is assigned to
/*
SELECT 
    p.name as person_name,
    pr.name as project_name,
    JSON_VALUE(pr.properties, '$.status') as project_status,
    JSON_VALUE(e.properties, '$.role') as person_role
FROM v_nodes_readable p
JOIN edges e ON p.node_id = e.from_node_id
JOIN v_nodes_readable pr ON e.to_node_id = pr.node_id
WHERE p.label = 'Person' 
AND pr.label = 'Project'
AND e.relationship_type = 'ASSIGNED_TO'
AND p.name = 'John Smith';
*/

-- Example 3: Find reporting hierarchy
/*
SELECT 
    emp.name as employee,
    mgr.name as manager,
    JSON_VALUE(e.properties, '$.since') as reporting_since
FROM v_nodes_readable emp
JOIN edges e ON emp.node_id = e.from_node_id
JOIN v_nodes_readable mgr ON e.to_node_id = mgr.node_id
WHERE emp.label = 'Person' 
AND mgr.label = 'Person'
AND e.relationship_type = 'REPORTS_TO';
*/

-- Example 4: Department budget analysis
/*
SELECT 
    JSON_VALUE(properties, '$.name') as department_name,
    JSON_VALUE(properties, '$.budget') as budget,
    JSON_VALUE(properties, '$.headCount') as head_count,
    ROUND(JSON_VALUE(properties, '$.budget') / JSON_VALUE(properties, '$.headCount'), 2) as budget_per_person
FROM nodes 
WHERE label = 'Department'
ORDER BY JSON_VALUE(properties, '$.budget') DESC;
*/

PROMPT 'Database utility scripts and views created successfully!'
PROMPT 'Use the views v_nodes_readable, v_edges_readable, v_graph_stats for easier data access.'
PROMPT 'Run SELECT get_graph_summary() FROM dual; to see a quick graph summary.'
