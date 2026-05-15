import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:4000',
})

export const buscarTodasCategorias = async (url: string) => {
  const response = await api.get(url)
  return response.data
}

export const buscarCategoriaPorId = async (url: string) => {
  const response = await api.get(url)
  return response.data
}

export const cadastrarCategoria = async <T,>(url: string, dados: T) => {
  const response = await api.post(url, dados)
  return response.data
}

export const atualizarCategoria = async <T,>(url: string, dados: T) => {
  const response = await api.put(url, dados)
  return response.data
}

export const deletarCategoria = async (url: string) => {
  const response = await api.delete(url)
  return response.data
}