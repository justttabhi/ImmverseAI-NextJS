import axios from "axios";
// import { API_URL } from "../config";
const API_URL = "http://localhost:4000";

export const AddUser = async (data) => {
    try {

        const res = await axios.post(`${API_URL}/api/create-user`, data, {
            headers: {
                "Content-Type": "application/json",

            }
        });


        return res.data;
    } catch (error) {

        console.error("Error:", error.response ? error.response.data : error.message);

    }
};


export const AddTask = async (data) => {
    try {

        const res = await axios.post(`${API_URL}/api/create-task`, data, {
            headers: {
                "Content-Type": "application/json",

            }
        });


        return res.data;
    } catch (error) {

        console.error("Error:", error.response ? error.response.data : error.message);

    }
};

export const UserLogin = async (data) => {
    try {
console.log('login send data',data);

        const res = await axios.post(`${API_URL}/api/user-login`, data, {
            headers: {
                "Content-Type": "application/json",

            }
        });


        return res.data;
    } catch (error) {

        console.error("Error:", error.response ? error.response.data : error.message);

    }
};

export const UpdateUser = async (data) => {
    try {

        const res = await axios.post(`${API_URL}/api/update`, data, {
            headers: {
                "Content-Type": "multipart/form-data",

            }
        });


        return res.data;
    } catch (error) {

        console.error("Error:", error.response ? error.response.data : error.message);

    }
};

export const UpdateTask = async (id, data) => {
  const res = await axios.put(`${API_URL}/api/update-task/${id}`, data, {
    headers: { 'Content-Type': 'application/json' }
  });
  return res.data;
};

export const DeleteTask = async (id) => {
  const res = await axios.delete(`${API_URL}/api/delete-task/${id}`);
  return res.data;
};

export const CompleteTask = async (id) => {
  const res = await axios.patch(`${API_URL}/api/complete-task/${id}`);
  return res.data;
};
