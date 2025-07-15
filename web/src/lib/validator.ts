import { safeParse } from "valibot";

export function formatValidationIssues(issues: ReturnType<typeof safeParse>["issues"]) {
  if (!issues) return null;

  const formattedIssues: Record<string, string> = {}; // [element_name]: error_message
  // override the previous message, show only the last found issue

  for (const issue of issues) {
    if (!issue.path?.length || !issue.path[0]?.key) continue;
    formattedIssues[`${issue.path[0].key}`] = issue.message;
  }

  return formattedIssues;
}
