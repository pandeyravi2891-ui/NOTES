import { useQuery } from "@tanstack/react-query";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useAllReports = (role) => {
  return useQuery({
    queryKey: ["adminReports"],

    queryFn: async () => {
      const response = await fetch(`${API_URL}/study/notes/admin/reports`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch reports");
      }

      return data.reports || [];
    },

    enabled: role === "Admin",
    staleTime: 2 * 60 * 1000,
  });
};
