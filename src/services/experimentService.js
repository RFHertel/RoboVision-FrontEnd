// services/experimentService.js
import axios from 'axios'

let baseURL;

if (import.meta.env.VITE_NODE_ENV === 'development') {
    baseURL = import.meta.env.VITE_APP_JSON_SERVER_BACKEND_URL;
  }
  else{
    baseURL = import.meta.env.VITE_APP_FLASK_SERVER_BACKEND_URL;
  }

export async function fetchExperiments() {
  const response = await axios.get(`${baseURL}/experiments`)
  return response.data
}

export async function getExperimentById(id) {
  const response = await axios.get(`${baseURL}/experiments/${id}`)
  return response.data
}

export async function createExperiment(experimentData) {
  const response = await axios.post(`${baseURL}/experiments`, experimentData)
  return response.data
}

export async function updateExperiment(id, updatedData) {
  const response = await axios.put(`${baseURL}/experiments/${id}`, updatedData)
  return response.data
}

// experimentService.js
export async function deleteExperiment(id) {
    await axios.delete(`${baseURL}/experiments/${id}`)
  }