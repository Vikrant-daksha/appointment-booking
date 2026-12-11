import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes fresh in memory
      gcTime: 1000 * 60 * 30, // Keep unused cache in memory for 30 minutes
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
