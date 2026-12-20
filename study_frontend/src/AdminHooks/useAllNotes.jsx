import { useQuery } from "@tanstack/react-query";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useAllNotes = (role) => {
    return useQuery({
        queryKey: ["adminNotes", role],

        queryFn: async () => {
            const response = await fetch(
                `${API_URL}/study/notes/admin/notes`,
                {
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Failed to fetch notes"
                );
            }

            return data;
        },

        enabled: role === "Admin",
        staleTime: 5 * 60 * 1000
    });
};