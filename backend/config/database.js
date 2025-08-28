const oracledb = require('oracledb');

// Configure Oracle client
try {
  // Set the Oracle client library directory if specified
  if (process.env.ORACLE_CLIENT_LIB_DIR) {
    oracledb.initOracleClient({ libDir: process.env.ORACLE_CLIENT_LIB_DIR });
  }
} catch (err) {
  console.error('Error initializing Oracle client:', err);
  process.exit(1);
}

// Connection configuration
const dbConfig = {
  user: process.env.DB_USER || 'kg_user',
  password: process.env.DB_PASSWORD || 'kg_password',
  connectString: process.env.DB_CONNECTION_STRING || 'localhost:1521/XE',
  poolMin: 2,
  poolMax: 10,
  poolIncrement: 2,
  poolTimeout: 60,
  stmtCacheSize: 30,
};

let pool;

// Create connection pool
async function initialize() {
  try {
    console.log('Initializing Oracle connection pool...');
    pool = await oracledb.createPool(dbConfig);
    console.log('Oracle connection pool created successfully');
    return pool;
  } catch (err) {
    console.error('Error creating Oracle connection pool:', err);
    throw err;
  }
}

// Get connection from pool
async function getConnection() {
  try {
    const connection = await pool.getConnection();
    return connection;
  } catch (err) {
    console.error('Error getting connection from pool:', err);
    throw err;
  }
}

// Close connection pool
async function close() {
  try {
    if (pool) {
      await pool.close(10);
      console.log('Oracle connection pool closed');
    }
  } catch (err) {
    console.error('Error closing Oracle connection pool:', err);
  }
}

// Execute query with connection management
async function executeQuery(sql, binds = [], options = {}) {
  let connection;
  try {
    connection = await getConnection();
    const result = await connection.execute(sql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
      autoCommit: true,
      ...options
    });
    return result;
  } catch (err) {
    console.error('Database query error:', err);
    throw err;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error('Error closing connection:', err);
      }
    }
  }
}

// Execute multiple queries in a transaction
async function executeTransaction(queries) {
  let connection;
  try {
    connection = await getConnection();
    
    // Start transaction
    const results = [];
    
    for (const query of queries) {
      const result = await connection.execute(
        query.sql, 
        query.binds || [], 
        { outFormat: oracledb.OUT_FORMAT_OBJECT, autoCommit: false }
      );
      results.push(result);
    }
    
    // Commit transaction
    await connection.commit();
    return results;
    
  } catch (err) {
    // Rollback on error
    if (connection) {
      try {
        await connection.rollback();
      } catch (rollbackErr) {
        console.error('Error rolling back transaction:', rollbackErr);
      }
    }
    console.error('Transaction error:', err);
    throw err;
  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (err) {
        console.error('Error closing connection:', err);
      }
    }
  }
}

module.exports = {
  initialize,
  getConnection,
  close,
  executeQuery,
  executeTransaction,
  oracledb
};
