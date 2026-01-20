import { useEffect, useState } from "react";
import { fetchStarWarsPeople } from "../api_services/swapi";
import { StarWarsPerson, SWError } from "../models/movie";

export const usePeople = () => {
    const [people, setPeople] = useState<StarWarsPerson[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;

        const loadPeople = async () => {
            try {
                const data = await fetchStarWarsPeople(signal);
                setPeople(data);
            } catch (err) {
                console.error("Failed to load people:", err);
                if (err instanceof SWError && err.name === "EmptyResult") {
                    setError("No people found");
                } else if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Unknown error occurred");
                }
            } finally {
                setLoading(false);
            }
        };

        loadPeople();
        return () => controller.abort();
    }, []);

    return { people, loading, error };
};
