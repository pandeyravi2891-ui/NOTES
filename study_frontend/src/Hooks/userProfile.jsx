
import { useQuery } from "@tanstack/react-query";

const fetchProfile = async () => {
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

    const response = await fetch(
        `${API_URL}/study/notes/get_profile`,
        {
            method: "GET",
            credentials: "include"
        }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch profile");
    }

    return data.user;
};

export const useProfile = () => {
    return useQuery({
        queryKey: ["profile"],
        queryFn: fetchProfile,
        staleTime: 5 * 60 * 1000,
        retry: false
    });
};
