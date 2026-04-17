let alunos = [];

document.getElementById("btnCadastrar").addEventListener("click", cadastrarAluno);
document.getElementById("btnRemover").addEventListener("click", removerAluno);


function cadastrarAluno() {
    let nome = document.getElementById("nome").value.trim();
    let nota1 = document.getElementById("nota1").value;
    let nota2 = document.getElementById("nota2").value;

    if (nome === "" || nota1 === "" || nota2 === "") {
        alert("Preencha todos os campos!");
        return;
    }

    let n1 = Number(nota1);
    let n2 = Number(nota2);
    let mediaCalculada = (n1 + n2) / 2;

    let aluno = {
        nome: nome,
        media: mediaCalculada,
        resultado: mediaCalculada >= 7 ? "Aprovado" : "Reprovado"
    };

    alunos.push(aluno);
    atualizarInterface();
    limparCampos();
}

function removerAluno() {
    let nomeBusca = document.getElementById("nome").value.trim();

    if (nomeBusca === "") {
        alert("Digite o nome do aluno no campo para removê-lo!");
        return;
    }

    let listaNova = alunos.filter(aluno => aluno.nome.toLowerCase() !== nomeBusca.toLowerCase());

    if (listaNova.length === alunos.length) {
        alert("Aluno não encontrado!");
    } else {
        alunos = listaNova;
        alert("Aluno removido!");
        atualizarInterface();
    }
    document.getElementById("nome").value = "";
}

function atualizarInterface() {
    let Alunos = alunos.map(a =>
        `<b>Nome:</b> ${a.nome} | <b>Média:</b> ${a.media.toFixed(1)} | <b>Resultado:</b> ${a.resultado}`
    ).join("<br>");

    document.getElementById("listaAlunos").innerHTML = Alunos || "Nenhum aluno cadastrado.";
    let destaques = alunos
        .filter(a => a.media === 10)
        .slice(0, 5); 

    let Destaques = destaques.map(a => `${a.nome}`).join("<br>");

    document.getElementById("listaDestaque").innerHTML = Destaques || "Nenhum destaque.";
}

function mostrarTop5() {
    let top = document.getElementById("topAlunos");
    top.innerHTML = "";

    let melhores = alunos.filter(function (aluno) {
        return Number(aluno.media) == 10;
    });

    melhores = melhores.slice(0, 5);

    melhores.forEach(function (aluno) {
        top.innerHTML += `<li>${aluno.nome}</li>`;
    });
}

function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nome").focus();
}