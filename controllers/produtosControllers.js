// Controlador para listar todos os produtos
function getProdutos(req, res) {
    // Dados simulados de produtos (simula o acesso ao banco de dados)
    const produtos = [
        { id: 1, nome: "Produto A", preco: 50.0 },
        { id: 2, nome: "Produto B", preco: 30.0 },
    ];
    // Define o status de sucesso e envia a lista de produtos como JSON
    res.statusCode = 200;
    res.end(JSON.stringify(produtos));

}
// Controlador para criar um novo produto
function createProduto(req, res) {
    let body = '';

    // Recebe os dados do corpo da requisição em partes (chunks)
    req.on("data", (chunk) => {
        body += chunk.toString();
    });

    // Processa os dados quando a requisição é concluída
    req.on("end", () => {
        try {
            const novoProduto = JSON.parse(body); // Converte a string JSON para um objeto JavaScript
            novoProduto.id = Date.now(); // Gera um ID único para o novo produto (simulação)
            
            // Define o status de criação bem-sucedida e envia a resposta com o novo produto criado
            res.statusCode = 201; // Status de criação bem-sucedida
            res.end(
                JSON.stringify({ message: "Produto criado com sucesso", produto: novoProduto })
            );
        } catch (error) {
            // Lida com erros de parsing JSON
            res.statusCode = 400; 
            res.end(JSON.stringify({ message: "Erro ao processar o produto" }));
        }

    });
}

//Controlador para atualizar um produto
function updateProduto(req, res) {

    const id = req.url.split('/')[3]; // Extrai o ID do produto da URL
    let body = '';

    // Recebe os dados do corpo da requisição em partes (chunks)
    req.on("data", (chunk) => {
        body += chunk.toString();
    });

    // Processa os dados após recepção completa
    req.on("end", () => {
        try {
            const produtoAtualizado = JSON.parse(body); // Converte a string JSON para um objeto JavaScript
            produtoAtualizado.id = parseInt(id, 10); // Garante que o ID seja um número inteiro

            // Define o status de atualização bem-sucedida e envia a resposta com o produto atualizado
            res.statusCode = 200; // Status de atualização bem-sucedida
            res.end(
                JSON.stringify({ 
                    message: "Produto atualizado com sucesso", 
                    produto: produtoAtualizado, 
                })
            );
            
        } catch (error) {
            // Lida com erros de parsing JSON
            res.statusCode = 400; 
            res.end(JSON.stringify({ message: "Erro ao processar o produto" }));
        }
    });
}

function deleteProduto(req, res) {
    const id = req.url.split('/')[3]; // Extrai o ID do produto da URL  
    // Define o status de sucesso e envia a resposta confirmando a exclusão do produto
    res.statusCode = 200; 
    res.end(JSON.stringify({ message: `Produto com ID ${id} deletado com sucesso` }));
}

// Exporta os controladores para serem usados em outros módulos
module.exports = {
    getProdutos,
    createProduto,
    updateProduto,
    deleteProduto,
};