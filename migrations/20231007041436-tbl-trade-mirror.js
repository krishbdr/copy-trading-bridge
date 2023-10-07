'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('tbltrademirror', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      tradingsymbol: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      lotsize: {
        type: Sequelize.DECIMAL,
        allowNull: false,
      },
      orderticketno: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      istraded: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      targetprice: {
        type: Sequelize.DECIMAL,
        allowNull: true
      },
      stoplossprice: {
        type: Sequelize.DECIMAL,
        allowNull: true
      },
      isclosedbymaster: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      ordertype: {
        type: Sequelize.STRING,
        allowNull: false
      },
      tradeopenprice: {
        type: Sequelize.DECIMAL,
        allowNull: false
      },
      isclosed: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
        allowNull: false,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
