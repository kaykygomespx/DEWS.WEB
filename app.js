const sequelize = require('../config/bd');
const Filme = require('../moldes/filme.model');
const express = require('express');
const exphbs = require('express-handlebars');

const app = express();


// Middleware para formulário
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// Configurando Handlebars
app.engine('handlebars', exphbs.engine({defaultLayout: false}));

app.set('view engine', 'handlebars');


// Banco fake
const filmes = [
  { id: 1, nome: 'Matrix', ano: 1999 },
  { id: 2, nome: 'Interestelar', ano: 2014 }
];


// Rota GET - Página inicial
app.get('/', (req, res) => {

  res.render('home', {
    titulo: 'Página Inicial'
  });

});


// Rota GET - Listar filmes
app.get('/filmes', (req, res) => {

  res.render('filmes', {
    filmes
  });

});


// Rota GET - Formulário de cadastro
app.get(
  '/filmes/cadastrar', 
  (req, res) => res.render('cadastrarFilme')
);


// Rota POST - Cadastrar filme
app.post('/filmes', (req, res) => {

  const nome = req.body.nome;
  const ano = req.body.ano;

  const novoFilme = {
    id: filmes.length + 1,
    nome,
    ano
  };

  filmes.push(novoFilme);

  res.redirect('/filmes');

});

// Inicializando servidor
app.listen(3000, () => {

  console.log('Servidor executando em http://localhost:3000');

async function conectarBD() {
  try {
    await sequelize.sync();
    console.log('Banco de dados sincronizado com sucesso!');
  } catch (erro) {
    console.error('Erro ao sincronizar:', erro);
  }
}

conectarBD();
