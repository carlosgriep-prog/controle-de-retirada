import {
  ref,
  push,
  set,
  get,
  update,
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";
import { db } from "./firebaseConfig.js";

const caminhoBD = ref(db, "retiradas");

export async function salvarRetirada(dados) {
  try {
    const novaRetiradaRef = push(caminhoBD);
    await set(novaRetiradaRef, {
      ...dados,
      status: "pendente",
      dataCriacao: new Date().getTime(),
    });
    return novaRetiradaRef.key;
  } catch (e) {
    console.error("Erro ao salvar:", e);
  }
}

export async function atualizarDevolucao(id) {
  try {
    const agora = new Date();
    const dataFormatada = `${agora.toLocaleDateString(
      "pt-BR"
    )} às ${agora.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    })}`;

    const atualizacoes = {};
    atualizacoes[`retiradas/${id}/status`] = "devolvido";
    atualizacoes[`retiradas/${id}/dataDevolucao`] = dataFormatada;

    await update(ref(db), atualizacoes);
    return dataFormatada;
  } catch (e) {
    console.error("Erro ao atualizar:", e);
  }
}

export async function buscarRegistros() {
  const snapshot = await get(caminhoBD);
  const lista = [];
  if (snapshot.exists()) {
    snapshot.forEach((childSnapshot) => {
      lista.push({
        id: childSnapshot.key,
        ...childSnapshot.val(),
      });
    });
  }
  return lista;
}
