import { useMutation } from "@tanstack/solid-query";
import { email, InferOutput, minLength, object, pipe, string } from "valibot";

import { apiClient } from "@/api/base";

export const feedbackSchema = object({
  email: pipe(string(), email("Invalid email address")),
  name: pipe(string(), minLength(3, "Please enter your name")),
  feedback: pipe(string(), minLength(3, "Please enter your feedback")),
});
export type FeedbackData = InferOutput<typeof feedbackSchema>;

export function useCreateFeedbackMutation() {
  return useMutation(() => ({
    mutationKey: ["feedback"],
    mutationFn: async (data: FeedbackData) => {
      return apiClient("/api/feedback/create", {
        method: "POST",
        noJsonParse: true,
        body: { ...data, route: window.location.pathname },
      });
    },
  }));
}
