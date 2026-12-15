export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isPreviewMode(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_PREVIEW_MODE === "true";
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) {
    return "";
  }
  return configured.replace(/\/+$/, "");
}

export function withBasePath(assetPath: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim().replace(/\/+$/, "") || "";
  if (!basePath || !assetPath.startsWith("/") || assetPath.startsWith(`${basePath}/`)) {
    return assetPath;
  }
  return `${basePath}${assetPath}`;
}
