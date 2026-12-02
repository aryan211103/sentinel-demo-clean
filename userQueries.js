function findByEmail(db, email) {
  const query = "SELECT * FROM users WHERE email = '" + email + "'";
  return db.query(query);
}

function searchByName(db, name) {
  return db.query(`SELECT * FROM users WHERE name LIKE '%${name}%'`);
}

function countActive(db, tenantId) {
  return db.query(
    'SELECT COUNT(*) FROM users WHERE tenant = ' + tenantId + ' AND active = true'
  );
}

function applyFilter(records, expression) {
  return records.filter((record) => eval(expression));
}

export { findByEmail, searchByName, countActive, applyFilter };
