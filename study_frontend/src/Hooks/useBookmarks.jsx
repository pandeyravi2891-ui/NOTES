import { useQuery } from '@tanstack/react-query';

export const useBookmarks = (role) => {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  return useQuery({
    queryKey: ['bookmarks'],

    queryFn: async () => {
      const response = await fetch(
        `${API_URL}/study/notes/get_bookmarks`,
        {
          method: "GET",
          credentials: "include"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      return data.bookmarks;
    },

    enabled: role === "Student",

    staleTime: 5 * 60 * 1000
  });


};