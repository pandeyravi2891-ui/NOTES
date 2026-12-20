import { useQuery } from '@tanstack/react-query'
// import { getAllStudents } from '../../../study_backend/Controllers/AdminController/allstudents';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useAllStudent = (role) => {
    return useQuery({
        queryKey: ['allstudent',role],

        queryFn: async () => {
            const response = await fetch(
                `${API_URL}/study/notes/admin/get_all_students`,
                {
                    credentials: 'include'
                }
            )

            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(data.message || 'Failed to fetch notes')
            }


            return data;
        },

        enabled : role === "Admin",

        staleTime: 5 * 60 * 1000
    })
}