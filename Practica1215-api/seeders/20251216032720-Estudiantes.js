'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const estudiantes = await queryInterface.bulkInsert("Estudiantes", [
      {
        nombre: "Juan Perez",
        correo: "juan.perez@example.com",
        numeroCuenta: "123456789",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        nombre: "Maria Gomez",
        correo: "maria.gomez@example.com",
        numeroCuenta: "987654321",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Estudiantes", null, {});
  }
};
