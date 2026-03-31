//Imporata módulos necessários
const fs = require("fs"); //Para leitura e gravação //importe de biblioteca do js.
const { hasUncaughtExceptionCaptureCallback } = require("process");
const prompt = require("prompt-sync")();

function menu(){
    console.log("\nMenu de contatos:");
    console.log("1. Adicionar Contatos");
    console.log("2. Listar Contatos");
    console.log("3. Atualizar Contato");
    console.log("4. Excluir Contato");
    console.log("5. Sair\n");
}

function main(){
    do{
        menu();
        opcao = prompt("Escolha uma opção: ");
        switch(opcao){
            case "1":
                adicionar();//chama a função para adicionar
                break;
            case "2":
                listar(); //chama a função listar 
                break;
            case "3":
                atualizar(); //chama a função atualizar
                break;
            case "4":
                excluir();//Chama a função excluir
                break;
            case "5":
                console.log("Saindo do Programa...")
                break ;  
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    } while(opcao !== "5");
}

//Função para ler os dados do arquivo JSON
function lerDados(){
    const dados = fs.readFileSync
    ("contatos.json","utf-8");
    return JSON.parse(dados || "[]"); //Transforma o JSON em um array, caso o JSON esteja vazio retorna um array vazio
}

function adicionar(){
    const nome = prompt("Digite o nome do contato: ");
    const telefone = prompt ("Digite o telefone: ");
    const contatos = lerDados();
    contatos.push({nome,telefone});
    salvarDados(contatos);
    console.log("Contato adicionado com sucesso!");
}
function listar(){
    const contatos = lerDados();
    console.log("\nContatos:");
    contatos.forEach((contato,index)=>{console.log(`${index + 1}.${contato.nome}-${contato.telefone}`);
});
}

//Funçãp para atualizar um contato
function atualizar(){
    const indexAtualizar = parseInt(prompt("Digite o número do contato a ser atualizado: ")) -1;
    const contatos = lerDados();
    if (indexAtualizar >=0 && indexAtualizar < contatos.length){
        const novoNome = prompt ("Digite o novo nome do contato: ");
        const novoTelefone = prompt("Digite o novo telefone do contato: ");

        contatos[indexAtualizar] = {nome: novoNome, telefone: novoTelefone};
        salvarDados(contatos);
        console.log("Contato atualizado com sucesso!");
    } else{
        console.log("índice inválido");
    }
}

//Função para excluir um contato (DELETE)
function excluir(){
    const indexExcluir = parseInt(prompt("Digite o index do contato a ser excluido:")) -1;
    const contatos = lerDados();
    if (indexExcluir >=0 && indexExcluir< contatos.length){
        contatos.splice(indexExcluir,1);
        salvarDados(contatos);
        console.log("contato excluído com sucesso.");
    } else{
        console.log("Índice inválido");
    }
}

//Função para salvar dados no arquivo JSON
function salvarDados(contatos) {
    fs.writeFileSync("contatos.json", JSON.stringify (contatos, null, 2));
}

//Inicia o programa 
main();