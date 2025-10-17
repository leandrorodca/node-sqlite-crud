const db = require('../db/database');

const UserDAO = {
  getAll: (callback) => {
    db.all('SELECT * FROM users', [], callback);
  },

  getById: (id, callback) => {
    db.get('SELECT * FROM users WHERE id = ?', [id], callback);
  },

  create: (user, callback) => {
    db.run('INSERT INTO users (name, email) VALUES (?, ?)', [user.name, user.email], function(err) {
      callback(err, { id: this.lastID, ...user });
    });
  },

  update: (id, user, callback) => {
    db.run('UPDATE users SET name = ?, email = ?, updated_at = datetime("now") WHERE id = ?', [user.name, user.email, id], callback);
  },

  delete: (id, callback) => {
    db.run('DELETE FROM users WHERE id = ?', [id], callback);
  }
};

module.exports = UserDAO;