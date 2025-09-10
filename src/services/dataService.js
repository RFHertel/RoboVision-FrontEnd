// services/ dataService.js

import axios from 'axios';

//const baseURL = 'http://localhost:3004'; // JSON Server URL

let baseURL;

if (import.meta.env.VITE_NODE_ENV === 'development') {
  baseURL = import.meta.env.VITE_APP_JSON_SERVER_BACKEND_URL;
}
else{
  baseURL = import.meta.env.VITE_APP_FLASK_SERVER_BACKEND_URL;
}


const data = {} //data will be stored here.

export const getCounter = async () => {
  try {
    const response = await axios.get(`${baseURL}/counter`);
    return response.data.value;
  } catch (error) {
    console.error('Error getting counter:', error);
    return 0;
  }
};

export const updateCounter = async (newValue) => {
  try {
    await axios.patch(`${baseURL}/counter`, { value: newValue });
  } catch (error) {
    console.error('Error updating counter:', error);
  }
};