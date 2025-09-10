// services/postCounterService.js
import axios from 'axios'

let baseURL;

if (import.meta.env.VITE_NODE_ENV === 'development') {
  baseURL = import.meta.env.VITE_APP_JSON_SERVER_BACKEND_URL;
}
else{
  baseURL = import.meta.env.VITE_APP_FLASK_SERVER_BACKEND_URL;
}