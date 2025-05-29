import { cn } from "@/utils/style";
import { NodeType } from "@/types/flowBuilder";

export function getNodeStyles(nodeType: NodeType) {
  return cn(
    "border-2 rounded-lg shadow-sm transition-all duration-200",
    nodeType === "start" ? "bg-green-50 border-green-300 text-green-800" : "",
    nodeType === "end" ? "bg-red-50 border-red-300 text-red-800" : "",
    nodeType === "conditional" ? "bg-blue-50 border-blue-300 text-blue-800" : "",
    nodeType === "action" ? "bg-gray-50 border-gray-300 text-gray-800" : ""
  );
}
