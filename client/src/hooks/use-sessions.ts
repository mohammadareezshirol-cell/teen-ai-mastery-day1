import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useSessions() {
  return useQuery({
    queryKey: [api.mockSessions.list.path],
    queryFn: async () => {
      const res = await fetch(api.mockSessions.list.path, { credentials: "include" });
      if (!res.ok) {
        throw new Error("Failed to fetch sessions");
      }
      const data = await res.json();
      return parseWithLogging(api.mockSessions.list.responses[200], data, "sessions.list");
    },
  });
}

type CreateSessionInput = z.infer<typeof api.mockSessions.create.input>;

export function useCreateSession() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (input: CreateSessionInput) => {
      const validated = api.mockSessions.create.input.parse(input);
      
      const res = await fetch(api.mockSessions.create.path, {
        method: api.mockSessions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const errData = await res.json();
          const error = api.mockSessions.create.responses[400].parse(errData);
          throw new Error(error.message);
        }
        throw new Error("Failed to create session");
      }
      
      const data = await res.json();
      return parseWithLogging(api.mockSessions.create.responses[201], data, "sessions.create");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.mockSessions.list.path] });
    },
  });
}
