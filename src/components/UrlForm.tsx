import { useState, type FormEvent } from "react";

interface UrlFormProps {
  onScan: (url: string) => Promise<void>;
  isLoading: boolean;
}

export function UrlForm({ onScan, isLoading }: UrlFormProps) {
  const [url, setUrl] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onScan(url);
  }

  return (
    <form className="scan-form" onSubmit={handleSubmit}>
      <label htmlFor="url">Website URL</label>
      <div className="input-row">
        <input
          id="url"
          name="url"
          type="url"
          required
          autoComplete="url"
          placeholder="https://example.com"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Scanning..." : "Scan URL"}
        </button>
      </div>
      <p>Use a complete URL beginning with http:// or https://.</p>
    </form>
  );
}
