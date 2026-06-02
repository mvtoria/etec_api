//Maria Vitoria Ap. Silva e Joao Pedro l. Bonato dos Santos 

//importa express 

const express = require('express'); 

const mysql = require('mysql2');

const app = express () 

// habilita JSON
app.use(express.json());

//conexao com o mysql
const conexao = mysql.createConnection({
    host: 'localhost',
    user:   'root',
    password:'',
    database:   'etec_api'

});

//conecta banco
conexao.connect((erro) => {
    if (erro) {
        console.log('Erro ao conectar');

        return;
    }

    console.log('Mysql conectado');
});

app.post('/usuarios', (req, res) => {
    const nome = req.body.nome;
    const idade = req.body.idade;
    const email = req.body.email;
    const cidade = req.body.cidade;

    const sql =
    `INSERT INTO usuarios
     (nome, idade, email, cidade)
      VALUES (?, ?, ?, ?)`;

    conexao.query(
        sql,
        [nome, idade, email, cidade],

        (erro, resultado) => {

            if (erro) {
                console.log(erro);
                return;

                res.json({
                    mensagem: 'Usuario criado com sucesso',
                });
            };
        });

//Cria rota GET - Principal 

app.get("/", (req, res) => { 

    //Retorna JSON 

    res.json({ 

        mensagem: 'API Funcionando', 

        curso: 'ETEC DS' 

    }); 

}); 

  

//Rota usuarios 

app.get('/usuarios', (req, res) => { 

    const sql = 'SELECT * FROM usuarios'; 

    conexao.query(sql, (erro, resultados) => {

        if (erro) {

            console.log(erro);

            return;
        }
  
        res.json(resultados); 

    });

}); 

//Inicia servidor 
app.listen(3000, () => { 

    console.log('Servidor rodando'); 

}); 

// Terminal
// rodar no terminal: node server.js
// acessar no navegador: http://localhost:3000/usuarios
// acessar no navegador: http://localhost:3000/produtos
// acessar no navegador: http://localhost:3000/filmes
// acessar no navegador: http://localhost:3000/celulares
// acessar no navegador: http://localhost:3000/jogos
// acessar no navegador: http://localhost:3000/ (rota principal)
// rodar no terminal: npm install mysql2
  
});