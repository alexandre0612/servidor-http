const http = require('http');
const { handleRequest } = require("./routes"); // importa as rotas configuradas
const PORT = 3333;
const server = http.createServer((req, res) => {
    handleRequest(req, res);// Redireciona todas as requisições para esta função
});
server.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`);
})