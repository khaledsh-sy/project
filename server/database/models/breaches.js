
module.exports = (connection, DataTypes) => {  
const Breaches = connection.define('Breaches', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    success: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    },
    found: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    fields: {
        type: DataTypes.JSON,
        allowNull: false
    },
    sources: {
        type: DataTypes.JSON,
        allowNull: false
    }
}, {
    tableName: 'breaches',
    timestamps: false     
});
return Breaches;
}