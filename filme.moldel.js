const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd');

const Filme = sequelize.define(
  'Filme', 
  {
    nome: {
      type: DataTypes.STRING,
    },
    ano: {
      type: DataTypes.INTEGER,
    }
  },
  {
    tableName: 'Filmes',
    timestamps: true
  }
);

module.exports = Filme;S

const sequelize = require('../config/bd');
const Filme = require('./filme.model');

async function conectarBD() {
  try {
    await sequelize.sync();
    console.log('Banco de dados sincronizado com sucesso!');
  } catch (erro) {
    console.error('Erro ao sincronizar:', erro);
  }
}

conectarBD();