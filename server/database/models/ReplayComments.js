

module.exports = (connection, DataTypes) => {
    const ReplayComments = connection.define('ReplayComments', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        replay: {
            type: DataTypes.TEXT,
            allowNull: false
        },
      comments_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'comments',
                key: 'id'
           }
       }
    }, {
       
        timestamps: true
    });

    return ReplayComments;
};
