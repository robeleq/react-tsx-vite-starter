import { LinkProps } from "@tanstack/react-router";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// `LinkProps['href']` may not include an indexable `href` key in all
// typings, causing it to resolve to `never`. Use a local, permissive
// `Href` union and runtime checks instead to avoid brittle indexed access.
type Href = string | URL | { url: string } | null | undefined | unknown;

export function isSameUrl(url1: Href, url2: Href) {
  return resolveUrl(url1) === resolveUrl(url2);
}

export function resolveUrl(url: Href): string {
  if (typeof url === "string") return url;
  if (url instanceof URL) return url.toString();
  if (url && typeof (url as any).url === "string") return (url as any).url;
  return String(url ?? "");
}
