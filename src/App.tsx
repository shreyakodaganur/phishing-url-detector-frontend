import { useEffect, useState } from "react";
import { getRecentScans, scanUrl } from "./api";
import { RiskBadge } from "./components/RiskBadge";
import { ScanHistory } from "./components/ScanHistory";
import { UrlForm } from "./components/UrlForm";
import type { ScanResult } from "./types";

export default function App() {
  const [current, setCurrent] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getRecentScans()
      .then(setHistory)
      .catch((reason: unknown) =>
        setError(reason instanceof Error ? reason.message : "Unable to load history"),
      );
  }, []);

  async function handleScan(url: string) {
    setIsLoading(true);
    setError("");

    try {
      const result = await scanUrl(url);
      setCurrent(result);
      setHistory((previous) => [result, ...previous.filter((scan) => scan.id !== result.id)]);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to scan URL");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main>
      <header className="hero">
        <p className="eyebrow">PBL Security Project</p>
        <h1>Phishing URL Detector</h1>
        <p>
          Check a website address for common phishing indicators before you visit it.
        </p>
      </header>

      <section className="panel" aria-labelledby="scan-heading">
        <h2 id="scan-heading">Scan a URL</h2>
        <UrlForm onScan={handleScan} isLoading={isLoading} />
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      {current && (
        <section className="panel result" aria-labelledby="result-heading">
          <div className="result-heading">
            <div>
              <p className="eyebrow">Latest result</p>
              <h2 id="result-heading">{current.url}</h2>
            </div>
            <RiskBadge risk={current.risk} score={current.score} />
          </div>
          <p className="result-summary">
            {current.risk === "safe"
              ? "No strong phishing indicators were found."
              : "Review the warning signs before opening this address."}
          </p>
          <ul>
            {current.reasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
          <details>
            <summary>View detector checks</summary>
            <ul>
              {current.checks.map((check) => (
                <li key={check.label}>
                  <strong>{check.label}:</strong> {check.detail}
                </li>
              ))}
            </ul>
          </details>
        </section>
      )}

      <section className="panel" aria-labelledby="history-heading">
        <h2 id="history-heading">Recent scans</h2>
        <ScanHistory scans={history} />
      </section>

      <footer>
        <p>
          This detector uses heuristics and does not guarantee that a URL is safe.
          Never enter passwords or payment details on an untrusted website.
        </p>
      </footer>
    </main>
  );
}
