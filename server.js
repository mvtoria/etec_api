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
    user:   '',
    password:'',
    database:   'etec_api'
});

//conecta banco
//proxima aula

  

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

    const usuarios = [ 

    { 

        id: 1, 

        nome: 'Maria', 

        idade: 12, 

        email: 'maria@1', 

        cidade: 'itu' 

    }, 

  

    { 

        id: 2, 

        nome: 'Mario', 

        idade: 21, 

        email: 'mario@10', 

        cidade: 'itupeva' 

    }, 

  

    { 

        id: 3, 

        nome: 'Joao', 

        idade: 33, 

        email: 'joao@123', 

        cidade: 'sao paulo' 

    }, 

  

    { 

        id: 4, 

        nome: 'Luana', 

        idade: 5, 

        email: 'lua@21', 

        cidade: 'salto' 

    }, 

] 

  

        res.json(usuarios); 

  

}); 

 

app.get('/produtos', (req, res) => { 

    const produtos = [ 

        { 

            nome: 'Carregador', 

            preco: 20, 

            uni_estoque: 100, 

        }, 

 

        { 

            nome: 'Mouse', 

            preco: 27, 

            uni_estoque: 33, 

        } 

    ] 

            res.json(produtos); 

}); 

 

app.get('/filmes', (req, res) => { 

    const filmes = [ 

        { 

            nome: 'Panico', 

            genero: 'Suspense' 

        }, 

 

        { 

            nome: 'Imagine me and you', 

            genero: 'Romance' 

        } 

    ] 

            res.json(filmes); 

}); 

 

 

app.get('/celulares', (req, res) => { 

    const celulares = [ 

        { 

            nome: 'Motorola  Moto e40', 

            memoria: '64 GB' 

        }, 

 

        { 

            nome: ' iPhone 13', 

            memoria: '128 GB' 

        } 

    ] 

            res.json(celulares); 

}); 

 

app.get('/jogos', (req, res) => { 

    const jogos = [ 

        { 

            nome: 'Minecraft', 

            genero: 'Sandbox' 

        }, 

 

        { 

            nome: 'The Last of Us', 

            genero: 'Survival horror' 

        } 

    ] 

            res.json(jogos); 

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
  
