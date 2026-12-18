import type { ScanResult } from "../types";
import { RiskBadge } from "./RiskBadge";

interface ScanHistoryProps {
  scans: ScanResult[];
}

export function ScanHistory({ scans }: ScanHistoryProps) {
  if (scans.length === 0) {
    return <p className="empty-state">No saved scans yet.</p>;
  }

  return (
    <div className="history-list">
      {scans.map((scan) => (
        <article className="history-card" key={scan.id}>
          <div>
            <p className="history-url">{scan.url}</p>
            <time dateTime={scan.createdAt}>
              {new Date(scan.createdAt).toLocaleString()}
            </time>
          </div>
          <RiskBadge risk={scan.risk} score={scan.score} />
        </article>
      ))}
    </div>
  );
}
