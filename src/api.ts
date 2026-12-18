import type { ScanResult } from "./types";

declare const process: {
  env: {
    VITE_API_URL?: string;
  };
};

const API_URL = process.env.VITE_API_URL ?? "/api";

async function request<T extends object>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const payload = (await response.json()) as
    | T
    | { error?: string; message?: string };

  if (!response.ok) {
    const error = "error" in payload && payload.error
      ? payload.error
      : "message" in payload && payload.message
        ? payload.message
        : "Request failed";
    throw new Error(error);
  }

  return payload as T;
}

export function scanUrl(url: string): Promise<ScanResult> {
  return request<ScanResult>("/scans", {
    method: "POST",
    body: JSON.stringify({ url }),
  });
}

export function getRecentScans(): Promise<ScanResult[]> {
  return request<ScanResult[]>("/scans");
}
