const db = require('../index');
const { Op } = require('sequelize');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
module.exports = {
    getAllUsers: async (req, res) => {
        try {   
            const users = await db.users.findAll();
            res.json(users);
        } catch (error) {
            console.error('Error fetching users:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

   getUserByEmail: async (req, res) => {
    try {
        const { email } = req.query;

        const user = await db.users.findOne({
            where: {
                email: email
            }
        });

       
            res.send(user);
        
    } catch (error) {
        console.error('Error fetching user by email:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
},


    createUser: async (req, res) => {
        if (!req.body.username || !req.body.email || !req.body.password) {
            return res.status(400).json({ error: 'All fields are required' });
        }   
        db.users.findOne({ where: { email: req.body.email } })
        .then(user => {
            if (user) {
                return res.status(400).json({ error: 'Email already in use' });
            }  
        }); 

        try {
            await db.users.create(req.body);

            res.status(201).send("newUser created");
        } catch (error) {
            console.error('Error creating user:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },
 authentication :  async (req, res) => {
  try {
         
    const user = await db.users.findOne({ where: { email: req.body.email } });
   
    if (!user) return res.status(400).send('User not found');
    console.log(user.password, req.body.password)

    const matching = bcrypt.compareSync(req.body.password, user.password) && (user.email == req.body.email ) && (user.username == req.body.username);
    console.log(matching);
    if (!matching) return res.status(400).send('Incorrect password');
  const token = jwt.sign({ id: user.id }, 'aaarefzrgegtdsfdsfaefeaf', { expiresIn: '1h' });
    res.status(200).json({ message: 'Authentication successful', user, token });

  } catch (err) {
    console.error(err);
    res.status(500).send(err);
  }
}
}