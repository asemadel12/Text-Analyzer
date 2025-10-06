import axios from "axios";
const API_URL = "http://localhost:8000/api";
export async function analyze(text) {
    try {
        const result = await axios.post(
            `${API_URL}/analyze`,
            { text },
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                }
            }
        );
        return result;
    } catch (error) {
        if (error.response)
            throw error.response;
        throw error;
    }
}
export async function reanalyzeById(id) {
    const token = localStorage.getItem("token");
    return axios.post(`${API_URL}/analyses/${id}/reanalyze`, {}, {
        headers: { Authorization: `Bearer ${token}` }
    });
}
export async function getAll({ page = 1, perPage = 10, q = "", label = "" } = {}) {
    const token = localStorage.getItem("token");
    const params = {
        page,
        per_page: perPage,
    };
    if (q) params.q = q;
    if (label) params.label = label;

    const res = await axios.get(`${API_URL}/PreviousResult`, {
        params,
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
}
