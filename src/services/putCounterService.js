// services/putCounterService.js
import axios from 'axios'

let baseURL;

if (import.meta.env.VITE_NODE_ENV === 'development') {
  baseURL = import.meta.env.VITE_APP_JSON_SERVER_BACKEND_URL;
}
else{
  baseURL = import.meta.env.VITE_APP_FLASK_SERVER_BACKEND_URL;
}

// With Flask Server:

export const getPutCounter = async () => {
  try {
    // e.g. GET /api/put_counter -> { "value": 5 }
    const response = await axios.get(`${baseURL}/put_counter`)
    return response.data.value
  } catch (error) {
    console.error('Error getting PUT counter:', error)
    return 0
  }
}

export const updatePutCounter = async (newValue) => {
  try {
    // e.g. PUT /api/put_counter -> { "value": X }
    await axios.put(`${baseURL}/put_counter`, { value: newValue })
  } catch (error) {
    console.error('Error updating PUT counter:', error)
  }
}