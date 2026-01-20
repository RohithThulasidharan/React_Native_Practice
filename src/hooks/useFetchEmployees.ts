import React, { useEffect, useState } from "react";
import { getEmployees } from "../api_services/borapi";
import { Employee } from "../models/employee";


export const useFetchEmployees = () => {
    const [employees, setEmployees] = useState(<Employee[]>[]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchEmployees = async () => {
            const result = await getEmployees(controller.signal);
            if (!result.ok) {
                setError(result.error);
                setLoading(false);
                return;
            }

            setEmployees(result.data);
            setLoading(false);
        }

        fetchEmployees();
    }, []);

    return { employees, loading, error };
};