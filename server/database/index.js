const { Sequelize,DataTypes } = require('sequelize');
 const connection = new Sequelize('breaches', 'root', 'kich', {
  host: 'localhost',
  dialect: 'mysql'
});

connection.authenticate()
  .then(() => {
    console.log('Connection has been established successfully.');
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });

  const db= {};
  db.Sequelize=Sequelize;
  db.connection=connection;
  db.users = require('./models/users')(connection,DataTypes);
  db.comments = require('./models/comments')(connection,DataTypes);
  db.breaches = require('./models/breaches')(connection,DataTypes);
 db.ReplayComments = require('./models/ReplayComments')(connection,DataTypes);
 db.Products = require('./models/products')(connection,DataTypes);

    

db.users.hasMany(db.comments, { foreignKey: 'id_user' });
db.comments.belongsTo(db.users);

db.comments.hasMany(db.ReplayComments, { foreignKey: 'comments_id' });
db.ReplayComments.belongsTo(db.comments);

db.users.hasMany(db.ReplayComments);
db.ReplayComments.belongsTo(db.users , { foreignKey: 'id_user' } );

 connection.sync({ alter: true })
.then(()=>{
  console.log("✅✅✅✅ CONNCETED TO DB ");
  
}).catch((err)=>{
  console.log("NOT CONNCETED", err);

});


  module.exports=db;
