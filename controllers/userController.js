const UserDAO = require('../dao/userDao');

const UserController = {
  getAll: (req, res) => {
    UserDAO.getAll((err, rows) => {
      if (err) return res.status(500).send(err);
      res.json(rows);
    });
  },
//com callback
//   getById: (req, res) => {
//     UserDAO.getById(req.params.id, (err, row) => {
//       if (err) return res.status(500).send(err);
//       if (!row) return res.status(404).send('Usuário não encontrado');
//       res.json(row);
//     });
//   },

//com Promise
//  getById: (id) => {
//     return new Promise((resolve, reject) => {
//       db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
//         if (err) {
//           reject(err);
//         } else {
//           resolve(row);
//         }
//       });
//     });
//   }
// ,
//com async/await
getById: async (req, res) => {
    try {
      const user = await UserDAO.getById(req.params.id);
      if (!user) {
        return res.status(404).send('Usuário não encontrado');
      }
      res.json(user);
    } catch (err) {
      res.status(500).send(err.message);
    }
  }
,

  create: (req, res) => {
    const user = req.body;
    UserDAO.create(user, (err, newUser) => {
      if (err) return res.status(500).send(err);
      res.status(201).json(newUser);
    });
  },

  update: (req, res) => {
    const user = req.body;
    UserDAO.update(req.params.id, user, (err) => {
      if (err) return res.status(500).send(err);
      res.send('Usuário atualizado');
    });
  },

  delete: (req, res) => {
    UserDAO.delete(req.params.id, (err) => {
      if (err) return res.status(500).send(err);
      res.send('Usuário deletado');
    });
  }
};

module.exports = UserController;