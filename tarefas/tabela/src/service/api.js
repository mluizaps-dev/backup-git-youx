import axios from "axios";

const url = "http://localhost:3000/categorias";
const urlUsuarios = "http://localhost:3000/todos"
const urlTodos = "http://localhost:3000/status"

export async function categorias() {
  const categorias = await axios.get(url)
  return categorias.data
}

export async function getTodos() {
    const response = await axios.get(urlUsuarios);
    return response.data;
}

export async function tarefaUsers( obj ) {
  const dados = await axios.post(urlUsuarios, obj)
  return dados.data
}

export async function deleteUser(id) {
  await axios.delete(`http://localhost:3000/todos/${id}`);
}

export async function editarUser(id, newUser) {
  await axios
    .patch(`http://localhost:3000/todos/${id}`, {
      tarefa: newUser.tarefa,
      categoria: newUser.categoria,
      data: newUser.data
    })
}

export async function todos() {
  const resposta = await axios.get(urlTodos);
  return resposta.data
}

export async function atualizarStatus( id ) {
  await axios.patch(`http://localhost:3000/todos/${id}`, {status: "concluido"})
}

export async function atualizarStatusPend( id ) {
  await axios.patch(`http://localhost:3000/todos/${id}`, {status: "Pendente"})
}
