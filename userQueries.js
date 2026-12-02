function findByEmail(db, email) {
  return db.query('SELECT * FROM users WHERE email = $1', [email]);
}

function searchByName(db, name) {
  return db.query('SELECT * FROM users WHERE name LIKE $1', [`%${name}%`]);
}

function countActive(db, tenantId) {
  return db.query(
    'SELECT COUNT(*) FROM users WHERE tenant = $1 AND active = true',
    [tenantId]
  );
}

function applyFilter(records, predicate) {
  return records.filter(predicate);
}

export { findByEmail, searchByName, countActive, applyFilter };
