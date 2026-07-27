import axios from "axios";

const API = axios.create({

    baseURL: import.meta.env.VITE_BACKEND_API_URL,

});

API.interceptors.request.use(

    (config) => {

        const token =
            sessionStorage.getItem("token");

        if (token) {

            config.headers.Authorization =
                `Bearer ${token}`;

        }

        return config;

    },

    (error) => Promise.reject(error)

);

API.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response?.status === 401) {

            window.dispatchEvent(
                new Event("tokenExpired")
            );

        }

        return Promise.reject(error);

    }

);

export default API;