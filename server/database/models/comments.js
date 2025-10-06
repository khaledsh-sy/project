module.exports = (connection, DataTypes) => {  
    const Comments = connection.define('Comments', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true 
        },
        name: {
            type: DataTypes.STRING,
            
        },
        content: {
            type: DataTypes.TEXT,                                               
            allowNull: false
        },
       id_user: {
          type: DataTypes.INTEGER,
             allowNull: false,
           references: {
               model: 'Users',
               key: 'id'
           }
       }
    });
    return Comments;
}