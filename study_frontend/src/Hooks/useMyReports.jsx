import { useQuery } from "@tanstack/react-query";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export function useMyReports() {
  return useQuery({
    queryKey: ["myReports"],

    queryFn: async () => {
      const response = await fetch(`${API_URL}/study/notes/get_my_reports`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch your reports");
      }

      return data.reports || [];
    },

    staleTime: 2 * 60 * 1000,
  });
}
