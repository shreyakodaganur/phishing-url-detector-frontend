export type RiskLevel = "safe" | "suspicious" | "high-risk";

export interface UrlCheck {
  label: string;
  passed: boolean;
  detail: string;
}

export interface ScanResult {
  id: string;
  url: string;
  score: number;
  risk: RiskLevel;
  reasons: string[];
  checks: UrlCheck[];
  createdAt: string;
}
