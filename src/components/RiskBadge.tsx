import type { RiskLevel } from "../types";

interface RiskBadgeProps {
  risk: RiskLevel;
  score: number;
}

export function RiskBadge({ risk, score }: RiskBadgeProps) {
  return (
    <span className={`risk-badge risk-${risk}`} aria-label={`${risk}, score ${score}`}>
      {risk === "high-risk" ? "High risk" : risk}
      <strong>{score}/100</strong>
    </span>
  );
}
