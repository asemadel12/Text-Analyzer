import axios from 'axios';

const API_URL = "http://localhost:8000/api";
export async function register({ username, password }) {
    try {
        const result = await axios.post(
            `${API_URL}/register`,
            { username, password },
            { headers: { "Content-Type": "application/json" } }
        );
        return result;
    } catch (err) {
        if (err.response) {
            throw err.response;
        }
        throw err;
    }
}
export async function login({ username, password }) {
    try {
        const result = await axios.post(
            `${API_URL}/login`,
            { username, password },
            { headers: { "Content-Type": "application/json" } }
        );
        return result;
    } catch (error) {

    }
}

export async function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
}