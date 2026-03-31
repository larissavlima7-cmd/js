const fs = require("fs");
const prompt = require('prompt-sync')();

//Menu Principal
function menu() {
    console.log("Menu de Contatos:")
    console.log("1.Adicionar contato");
    console.log("2.Listar contatos");
    console.log("3.Atualizar contato");
    console.log("4.Excluir contato");
    console.log("5.Sair");
}

//Escolha de rupo
function scolherGrupo(){
    console.log("\nTipo de contato:")
    console.log("1.Aluno");
    console.log("2.Professor");

    const opcao = prompt("Escolha: ");

    if(opcao == "1") return "alunos";
    if(opcao == "2") return "professores";

    console.log("Opção Inválida!");
    return null;
}

function lerDados() {
    const dados = fs.readFileSync("contatos.json", "utf-8");
    return JSON.parse(dados);
}

//salva no JSON
function salvarDados(dados){
    fs.writeFileSync("contatos.json", JSON.stringify(dados, null, 2));
}

//Função para adicionar contato (CREATE)
function adicionar(){
    const grupo = escolherGrupo();
    if (!grupo) return; //(!grupo) == (grupo == null)

    const nome = prompt("Nome: ");
    const telefone = prompt("Telefone: ")

    const dados = lerDados();
    dados[grupo].push({nome, telefone});

    salvarDados(dados);
    console.log("Contato adicionado com sucesso!");
}

//Função para listra um grupo
function listar(){
    const grupo = escolherGrupo();
    if(!grupo) return;

    const dados = lerDados();

    console.log(`\n Lista de ${grupo.toUpperCase()}:`);
    dados [grupo].forEach((contato,index) => {
        console.log(`${index+1}.${contato.nome}-${contato.telefone}`);
    });
}

//Função para atualizar
function atualizar(){
    const grupo = escolherGrupo();
    if (!grupo) return;

    const dados = lerDados();

    const index = parseInt(prompt("Numero do contato: ")) -1;
    if(index >=0 && index < dados[grupo].length) {
        const nome = prompt("Novo nome: ");
        const telefone = prompt("Novo telefone: ");

        dados[grupo][index] = {nome, telefone};
        salvarDados(dados);

        console.log("Contato atualizado com sucesso!")
    }else{
        console.log("Indice inválido");
    }
}

//Função para apagar um contato
function excluir(){
    
}