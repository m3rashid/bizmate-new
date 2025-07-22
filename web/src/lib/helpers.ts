import { parse } from "valibot";

import { userJwtTokenSchema } from "@/types/user";

export function generateRandomString(len = 10) {
  return Math.random()
    .toString(36)
    .substring(2, len + 2);
}

export function toSentenceCase(str: string | string[]) {
  if (typeof str === "string") return str.charAt(0).toUpperCase() + str.slice(1);
  return str.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(" ");
}

export function shuffleArray(arr: Array<any>) {
  const newArr = [...arr];
  return newArr.sort(() => Math.random() - 0.5);
}

export function camelCaseToSentenceCase(str: string) {
  const result = str.replace(/([A-Z])/g, " $1");
  return toSentenceCase(result);
}

export function snakeCaseToSentenceCase(str: string) {
  const result = str.replace(/_/g, " ");
  return toSentenceCase(result);
}

export function filterBykeys(obj: Record<string, any>, keys: string[]): Record<string, any> {
  return Object.keys(obj).reduce((acc, key) => ({ ...acc, ...(!keys.includes(key) ? { [key]: obj[key] } : {}) }), {});
}

export function isUuid(id: string) {
  const regex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
  return regex.test(id);
}

function tokenTimeToDate(tokenTime: number) {
  const date = new Date(0);
  date.setUTCSeconds(tokenTime);
  return date;
}

export function getUserFromJwtToken(token: string | null) {
  try {
    if (!token) throw new Error("No JWT token found");

    const user = JSON.parse(atob(token.split(".")[1]));
    const res = parse(userJwtTokenSchema, user);

    const now = new Date();
    const tokenExpiryTime = tokenTimeToDate(res.exp);
    if (now > tokenExpiryTime) throw new Error("JWT expired");

    return res;
  } catch {
    return null;
  }
}

export function truncateString(str: string | undefined, maxLength: number) {
  if (!str) return "";
  return str.length > maxLength ? str.slice(0, maxLength) + "..." : str;
}

export function oklchToHex(oklch: string) {
  // Parse OKLCH values from string like "oklch(0.5 0.2 25)"
  const match = RegExp(/oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/).exec(oklch);
  if (!match) return oklch;

  const [_, l, c, h] = match;

  // Convert OKLCH to RGB
  const lightness = parseFloat(l);
  const chroma = parseFloat(c);
  const hue = parseFloat(h);

  // Simple conversion - this is an approximation
  // Convert to RGB in 0-255 range
  const r = Math.round((lightness + chroma * Math.cos((hue * Math.PI) / 180)) * 255);
  const g = Math.round((lightness + chroma * Math.cos(((hue - 120) * Math.PI) / 180)) * 255);
  const b = Math.round((lightness + chroma * Math.cos(((hue + 120) * Math.PI) / 180)) * 255);

  // Clamp values between 0-255
  const clamp = (n: number) => Math.min(255, Math.max(0, n));

  // Convert to hex
  const toHex = (n: number) => clamp(n).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
