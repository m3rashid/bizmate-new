import { JSX } from "solid-js";
import Play from "lucide-solid/icons/play";
import StopCircle from "lucide-solid/icons/stop-circle";
import GitBranch from "lucide-solid/icons/git-branch";
import PlayCircle from "lucide-solid/icons/play-circle";
import { type LucideProps } from "lucide-solid";

export type IconType = (props: LucideProps) => JSX.Element;

export const icons = {
  Play,
  StopCircle,
  GitBranch,
  PlayCircle,
} as const;
