import axios from "axios";
// import { API_URL } from "../config";
const API_URL = "http://localhost:4000";



export const GetAllUsers = async (params) => {

    try {
        const res = await axios.get(`${API_URL}/api/all-users`, {
            headers: {
                'Content-Type': 'application/json',
               
            }
        });
        return res?.data;
    } catch (error) {
        console.error("Error:", error.response ? error.response.data : error.message);
    }
}

export const GetAllTasks = async (params) => {

    try {
        const res = await axios.get(`${API_URL}/api/tasks`, {
            headers: {
                'Content-Type': 'application/json',
               
            }
        });
        return res?.data;
    } catch (error) {
        console.error("Error:", error.response ? error.response.data : error.message);
    }
}

export const GetUserById = async (id) => {

    try {
        const res = await axios.get(`${API_URL}/api/getUserById/${id}`, {
            
            headers: {
                'Content-Type': 'application/json',
                
            }
        });
        return res?.data;
    } catch (error) {
        console.error("Error:", error.response ? error.response.data : error.message);
    }
}
export const DeleteUser = async (id) => {

    try {
        const res = await axios.get(`${API_URL}/api/delete/${id}`, {
         
            headers: {
                'Content-Type': 'application/json',
               
            }
        });
        return res?.data;
    } catch (error) {
        console.error("Error:", error.response ? error.response.data : error.message);
    }
}
