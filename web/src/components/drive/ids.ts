import { useNavigate, useParams } from "@tanstack/react-router";
import Sqids from "sqids";

export const driveTypes = ["live", "trash"] as const;
export type DriveType = (typeof driveTypes)[number];

const initialLiveNumbers = [1, 1, 1];
const initialTrashNumbers = [0, 0, 0];

export function generateDriveSlug(driveType: DriveType, ids: number[]) {
  const initialNumbers = driveType === "live" ? initialLiveNumbers : initialTrashNumbers;
  const sqids = new Sqids({ minLength: 8 });
  const slug = sqids.encode([...initialNumbers, ...ids]);
  return slug;
}

export function decodeDriveSlug(slug?: string) {
  if (!slug) throw new Error("Invalid slug");

  const sqids = new Sqids({ minLength: 8 });
  const numberIds = sqids.decode(slug);

  if (numberIds.length < 3) throw new Error("Invalid slug");

  const [i, j, k, ...rest] = numberIds;
  if (i !== j && j !== k) throw new Error("Invalid slug");

  const type = i === 1 ? "live" : "trash";
  const backDecode = generateDriveSlug(type, rest);
  if (backDecode !== slug) throw new Error("Invalid slug");

  return { type, ids: rest };
}

export function useDriveNavigation() {
  const navigate = useNavigate();
  const { driveType, slug, workspaceSlug } = useParams({ from: "/$workspaceSlug/drive/$driveType/$slug" });

  function canGoBack() {
    try {
      const { type, ids } = decodeDriveSlug(slug);
      return type === driveType && ids.length > 0;
    } catch {
      return false;
    }
  }

  function goBack() {
    try {
      const { type, ids } = decodeDriveSlug(slug);
      if (type !== driveType) throw new Error("Invalid slug");

      if (ids.length === 0) {
        navigate({ to: "/$workspaceSlug", params: { workspaceSlug } });
      }

      const newIds = ids.slice(0, -1);
      const newSlug = generateDriveSlug(driveType as DriveType, newIds);
      navigate({ to: "/$workspaceSlug/drive/$driveType/$slug", params: { workspaceSlug, driveType, slug: newSlug } });
    } catch (err) {
      console.warn(err);
    }
  }

  function goForward(nextId: number) {
    try {
      const { type, ids } = decodeDriveSlug(slug);
      if (type !== driveType) throw new Error("Invalid slug");

      const newIds = [...ids, nextId];
      const newSlug = generateDriveSlug(driveType as DriveType, newIds);
      navigate({ to: "/$workspaceSlug/drive/$driveType/$slug", params: { workspaceSlug, driveType, slug: newSlug } });
    } catch (err) {
      console.warn(err);
    }
  }

  return {
    canGoBack,
    goBack,
    goForward,
  };
}
