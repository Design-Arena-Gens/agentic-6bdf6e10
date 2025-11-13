"use client";

import { useState } from 'react';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { posted: number; checked: number }>(null);
  const [error, setError] = useState<string | null>(null);

  async function triggerIngest() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/cron", { method: "POST" });
      const data = await res.json();
      setResult(data);
    } catch (e: any) {
      setError(e?.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <div className="card">
        <h1 className="h1">Crude Oil News Agent</h1>
        <p className="p">Fetches high-intensity crude oil news from trusted RSS sources and posts to your Telegram group.</p>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: '1rem' }}>
          <button className="btn" onClick={triggerIngest} disabled={loading}>
            {loading ? 'Running?' : 'Run now'}
          </button>
          <span className="badge">Scheduled every 15 minutes</span>
        </div>
        {result && (
          <div className="list code">
            <div>Checked items: {result.checked}</div>
            <div>Posted to Telegram: {result.posted}</div>
          </div>
        )}
        {error && (
          <div className="list" style={{ color: '#b91c1c' }}>
            <div className="code">{error}</div>
          </div>
        )}
        <div className="list" style={{ marginTop: '1rem' }}>
          <div className="code">TELEGRAM_BOT_TOKEN configured: {process.env.NEXT_PUBLIC_TELEGRAM_CONFIGURED ? 'yes' : 'no'}</div>
          <div className="code">TELEGRAM_CHAT_ID configured: {process.env.NEXT_PUBLIC_TELEGRAM_CHAT_CONFIGURED ? 'yes' : 'no'}</div>
        </div>
      </div>
    </main>
  );
}
