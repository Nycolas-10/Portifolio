const CHAVE = "mensagens_portfolio";

function obterMensagens() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE) || "[]");
        return Array.isArray(dados) ? dados : [];
    } catch (erro) {
        console.error("Não foi possível ler as mensagens armazenadas:", erro);
        return [];
    }
}

function salvarMensagens(dados) {
    localStorage.setItem(CHAVE, JSON.stringify(dados));
}

function iniciar() {
    if (localStorage.getItem(CHAVE) === null) {
        const exemplos = [];
        for (let i = 1; i <= 20; i++) {
            exemplos.push({
                id: i,
                nome: `Teste ${i}`,
                email: `teste${i}@email.com`,
                assunto: "Contato",
                mensagem: `Mensagem de teste ${i}`
            });
        }
        salvarMensagens(exemplos);
    }
}

iniciar();

async function salvarFormulario(evento) {
    evento.preventDefault();

    const formulario = evento.target;
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const assunto = document.getElementById("assunto").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const status = document.getElementById("statusContato");
    const botao = document.getElementById("botaoEnviar");

    if (!nome || !email || !assunto || !mensagem) {
        status.textContent = "Preencha todos os campos antes de enviar.";
        status.className = "mb-2 text-danger";
        return;
    }

    if (!formulario.reportValidity()) return;

    botao.disabled = true;
    botao.textContent = "Enviando...";
    status.textContent = "Enviando sua mensagem...";
    status.className = "mb-2 text-muted";

    try {
        const resposta = await fetch("https://formsubmit.co/ajax/ts2nycolas25@gmail.com", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name: nome,
                email: email,
                assunto: assunto,
                mensagem: mensagem,
                _subject: `Novo contato pelo portfólio: ${assunto}`,
                _template: "table",
                _replyto: email
            })
        });

        const resultado = await resposta.json();
        const sucesso = resposta.ok && (
            resultado.success === true ||
            resultado.success === "true"
        );

        if (!sucesso) {
            throw new Error(resultado.message || "O serviço não confirmou o envio.");
        }

        // Mantém uma cópia local para os testes do CRUD no painel administrativo.
        const dados = obterMensagens();
        dados.push({ id: Date.now(), nome, email, assunto, mensagem });
        salvarMensagens(dados);

        status.textContent = "Mensagem enviada! Obrigado pelo contato.";
        status.className = "mb-2 text-success";
        formulario.reset();
    } catch (erro) {
        console.error("Erro ao enviar mensagem:", erro);
        status.textContent = "Não foi possível enviar agora. Verifique sua conexão e tente novamente.";
        status.className = "mb-2 text-danger";
    } finally {
        botao.disabled = false;
        botao.textContent = "Enviar";
    }
}

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

function listarMensagens() {
    const tabela = document.getElementById("tabela");
    if (!tabela) return;

    const dados = obterMensagens();
    if (dados.length === 0) {
        tabela.innerHTML = '<tr><td colspan="6" class="text-center">Nenhuma mensagem cadastrada.</td></tr>';
        return;
    }

    tabela.innerHTML = dados.map(item => `
        <tr>
            <td>${escaparHTML(item.id)}</td>
            <td>${escaparHTML(item.nome)}</td>
            <td>${escaparHTML(item.email)}</td>
            <td>${escaparHTML(item.assunto)}</td>
            <td>${escaparHTML(item.mensagem)}</td>
            <td class="text-nowrap">
                <button class="btn btn-warning btn-sm me-1" onclick="editarMensagem(${Number(item.id)})">Editar</button>
                <button class="btn btn-danger btn-sm" onclick="excluirMensagem(${Number(item.id)})">Excluir</button>
            </td>
        </tr>
    `).join("");
}

function editarMensagem(id) {
    const dados = obterMensagens();
    const item = dados.find(mensagem => Number(mensagem.id) === Number(id));
    if (!item) return;

    const nome = prompt("Nome:", item.nome);
    if (nome === null) return;
    const email = prompt("E-mail:", item.email);
    if (email === null) return;
    const assunto = prompt("Assunto:", item.assunto);
    if (assunto === null) return;
    const mensagem = prompt("Mensagem:", item.mensagem);
    if (mensagem === null) return;

    if (![nome, email, assunto, mensagem].every(valor => valor.trim())) {
        alert("Os campos não podem ficar vazios. A edição não foi salva.");
        return;
    }

    item.nome = nome.trim();
    item.email = email.trim();
    item.assunto = assunto.trim();
    item.mensagem = mensagem.trim();
    salvarMensagens(dados);
    listarMensagens();
}

function excluirMensagem(id) {
    if (!confirm("Deseja realmente excluir esta mensagem?")) return;
    const dados = obterMensagens().filter(item => Number(item.id) !== Number(id));
    salvarMensagens(dados);
    listarMensagens();
}

// Mantém compatibilidade com o nome usado em versões anteriores.
function excluir(id) {
    excluirMensagem(id);
}

document.addEventListener("DOMContentLoaded", () => {
    listarMensagens();
});
