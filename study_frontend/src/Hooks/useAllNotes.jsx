import { useQuery } from '@tanstack/react-query'

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useAllNotes = (role) => {
    return useQuery({
        queryKey: ['allNotes'],

        queryFn: async () => {
            const response = await fetch(
                `${API_URL}/study/notes/get_all_notes`,
                {
                    credentials: 'include'
                }
            )

            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(data.message || 'Failed to fetch notes')
            }

            return data.notes
        },

        enabled : role === "Student",

        staleTime: 5 * 60 * 1000
    })
}