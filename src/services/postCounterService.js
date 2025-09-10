// services/postCounterService.js
import axios from 'axios'

let baseURL;

if (import.meta.env.VITE_NODE_ENV === 'development') {
  baseURL = import.meta.env.VITE_APP_JSON_SERVER_BACKEND_URL;
}
else{
  baseURL = import.meta.env.VITE_APP_FLASK_SERVER_BACKEND_URL;
}

//With Flask Server:

export const getPostCounters = async () => {
  try {
    // GET /api/post_counters
    const response = await axios.get(`${baseURL}/post_counters`)
    return response.data
  } catch (error) {
    console.error('Error getting POST counters:', error)
    return []
  }
}

export const addPostCounterRecord = async (newValue) => {
  try {
    const now = new Date().toISOString()
    const newRecord = {
      datetime: now,
      value: newValue
    }
    // POST /api/post_counters
    const response = await axios.post(`${baseURL}/post_counters`, newRecord)
    return response.data
  } catch (error) {
    console.error('Error adding POST counter record:', error)
  }
}

export const deletePostCounterRecord = async (id) => {
  try {
    // DELETE /api/post_counters/<id>
    await axios.delete(`${baseURL}/post_counters/${id}`)
  } catch (error) {
    console.error('Error deleting POST counter record:', error)
  }
}

export const deleteAllPostCounters = async (records) => {
  // Option A: If you have an endpoint to clear all
  //           you can just call axios.delete(`${baseURL}/post_counters`)
  // Option B: Loop over each record
  for (const rec of records) {
    await axios.delete(`${baseURL}/post_counters/${rec.id}`)
  }
}

