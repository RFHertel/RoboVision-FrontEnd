// services/putCounterService.js
import axios from 'axios'

let baseURL;

if (import.meta.env.VITE_NODE_ENV === 'development') {
  baseURL = import.meta.env.VITE_APP_JSON_SERVER_BACKEND_URL;
}
else{
  baseURL = import.meta.env.VITE_APP_FLASK_SERVER_BACKEND_URL;
}

//With DB.JSON:

export const getPutCounter = async () => {
  try {
    const response = await axios.get(`${baseURL}/countersWithPutForComponent1/1`)
    return response.data.value
  } catch (error) {
    console.error('Error getting PUT counter:', error)
    return 0
  }
}

export const updatePutCounter = async (newValue) => {
  try {
    // Use PUT to replace the existing item with ID = 1
    await axios.put(`${baseURL}/countersWithPutForComponent1/1`, { id: 1, value: newValue })
  } catch (error) {
    console.error('Error updating PUT counter:', error)
  }
}

