import axios from "axios";

import { API_BASE_URL } from "../config/apiConfig";
import { Employee } from "../models/employee";
import { Result } from "../models/result";

const axiosClient = axios.create({ baseURL: API_BASE_URL, timeout: 5000 });

axiosClient.interceptors.response.use(
    response => response,
    error => {
        let message = "Something went wrong";
        // if (error.response?.status === 401) {
        //     logout();
        // }
        if (!error.response) {
            message = 'Network error. Please check your connection.';
        } else {
            message = error.response.data?.message ??
                `Request failed with status ${error.response.status}`;
        }

        return Promise.reject({
            message: message,
            status: error.response?.status
        });
    }
);

export async function getEmployees(signal: AbortSignal): Promise<Result<Employee[]>> {
    try {
        const response = await axiosClient.get("/employees", { signal: signal });
        console.log(`response: `, response);
        return { ok: true, data: response.data.employees };
    } catch (err: any) {
        return {
            ok: false, error: err.message ?? "Something went wrong"
        };
    }
}

