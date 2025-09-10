// services/userServicesjs:

import axios from 'axios'

let baseURL;

if (import.meta.env.VITE_NODE_ENV === 'development') {
  baseURL = import.meta.env.VITE_APP_JSON_SERVER_BACKEND_URL;
}
else{
  baseURL = import.meta.env.VITE_APP_FLASK_SERVER_BACKEND_URL;
}

// 1) Validate credentials: returns the user object if correct, otherwise null
export async function loginUser(username, password) {
  try {
    // GET /users?username=XXX&password=YYY
    const response = await axios.get(`${baseURL}/users`, {
      params: {
        username,
        password
      }
    })
    // response.data is an array of matching users
    if (response.data.length > 0) {
      return response.data[0] // Return the first match
    } else {
      return null
    }
  } catch (error) {
    console.error('Error during loginUser:', error)
    return null
  }
}

// 2) Create a new user (for admin usage)
export async function createUser(newUser) {
  try {
    // newUser = { username, password, role }
    const response = await axios.post(`${baseURL}/users`, newUser)
    return response.data
  } catch (error) {
    console.error('Error creating user:', error)
    throw error
  }
}

// 3) Update user info (for admin usage)
export async function updateUser(userId, updatedFields) {
  try {
    const response = await axios.patch(`${baseURL}/users/${userId}`, updatedFields)
    return response.data
  } catch (error) {
    console.error('Error updating user:', error)
    throw error
  }
}

// 4) Delete a user (for admin usage)
export async function deleteUser(userId) {
  try {
    await axios.delete(`${baseURL}/users/${userId}`)
    return true
  } catch (error) {
    console.error('Error deleting user:', error)
    return false
  }
}

// 5) Fetch all users (for admin usage)
export async function fetchAllUsers() {
  try {
    const response = await axios.get(`${baseURL}/users`)
    return response.data // array of user objects
  } catch (error) {
    console.error('Error fetching users:', error)
    return []
  }
}