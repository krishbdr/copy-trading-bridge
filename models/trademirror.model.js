const { Sequelize, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const TradeMirror = sequelize.define('tbltrademirror', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        tradingsymbol: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lotsize: {
            type: DataTypes.DECIMAL,
            allowNull: false,
        },
        orderticketno: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        istraded: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        targetprice: {
            type: DataTypes.DECIMAL,
            allowNull: true,
        },
        stoplossprice: {
            type: DataTypes.DECIMAL,
            allowNull: true,
        },
        isclosedbymaster: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        ordertype: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        tradeopenprice: {
            type: DataTypes.DECIMAL,
            allowNull: false,
        },
        isclosed: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
            allowNull: false,
        },
        updatedAt: {
            type: DataTypes.DATE,
            defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
            allowNull: false,
        },
    }, {
        tableName: 'tbltrademirror', // Specify the table name here
    });

    return TradeMirror;
};
