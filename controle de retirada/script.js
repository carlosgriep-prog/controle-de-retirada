import { salvarRetirada, atualizarDevolucao, buscarRegistros } from "./crud.js";

const btn = document.getElementById("btnRegistrar");
const corpoTabela = document.getElementById("corpoTabela");

function adicionarLinhaNaTabela(id, dados) {
  const linha = document.createElement("tr");
  const isDevolvido = dados.status === "devolvido";
  const isLeitinho = dados.status === "leitinho_bloqueado";

  if (isDevolvido) {
    linha.className = "devolvido";
  } else if (isLeitinho) {
    linha.className = "pendente";
  } else {
    linha.className = "pendente";
  }

  linha.innerHTML = `
        <td>${dados.aluno}</td>
        <td>${dados.professor}</td>
        <td>${dados.ferramenta}</td>
        <td>${dados.quantidade}</td>
        <td class="col-data">${
          dados.dataDevolucao || (isLeitinho ? "NUNCA SERÁ DEVOLVIDA" : "-")
        }</td>
        <td class="col-acao">
            ${
              isDevolvido || isLeitinho
                ? "Encerrado"
                : `<button class="btnDevolver">Devolver</button>`
            }
        </td>
    `;

  if (!isDevolvido && !isLeitinho) {
    const btnDev = linha.querySelector(".btnDevolver");
    btnDev.onclick = async () => {
      if (dados.professor.toLowerCase() === "leitinho") {
        linha.querySelector(".col-data").innerText =
          "O PROFESSOR LEITINHO DISSE QUE NUNCA VAI DEVOLVER ESSA FERRAMENTA";
        linha.querySelector(".col-data").style.color = "orange";
        linha.querySelector(".col-acao").innerText = "Bloqueado";

        return;
      }

      const dataHora = await atualizarDevolucao(id);
      if (dataHora) {
        linha.className = "devolvido";
        linha.querySelector(".col-data").innerText = dataHora;
        linha.querySelector(".col-acao").innerText = "Finalizado";
      }
    };
  }

  corpoTabela.appendChild(linha);
}

btn.onclick = async () => {
  const dados = {
    aluno: document.getElementById("alunoin").value,
    professor: document.getElementById("professorin").value,
    ferramenta: document.getElementById("ferramentain").value,
    quantidade: document.getElementById("quantidadein").value,
  };

  if (
    !dados.aluno ||
    !dados.professor ||
    !dados.ferramenta ||
    !dados.quantidade
  ) {
    alert("Preencha todos os campos!");
    return;
  }

  const id = await salvarRetirada(dados);
  adicionarLinhaNaTabela(id, { ...dados, status: "pendente" });
  document.querySelectorAll("input").forEach((input) => (input.value = ""));
};

window.onload = async () => {
  const dadosIniciais = await buscarRegistros();
  dadosIniciais.sort((a, b) => a.dataCriacao - b.dataCriacao);
  dadosIniciais.forEach((item) => {
    adicionarLinhaNaTabela(item.id, item);
  });
};
