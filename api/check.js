// Vercel serverless function: GET /api/check?url=example.com
// The Ahrefs key is read from the Vercel environment variable AHREFS_API_KEY (or Ahrefs).
import { analyze } from './_lib/analyze.js';

// Small per-instance rate limit: 8 checks per minute per visitor.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 8;
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'GET') return res.status(405).send(JSON.stringify({ error: 'Method not allowed.' }));

  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  if (limited(ip)) return res.status(429).send(JSON.stringify({ error: 'Too many checks. Please wait a minute and try again.' }));

  try {
    const result = await analyze(req.query?.url, { ahrefsKey: process.env.AHREFS_API_KEY || process.env.Ahrefs || process.env.AHREFS || '' });
    return res.status(200).send(JSON.stringify(result));
  } catch (err) {
    return res.status(400).send(JSON.stringify({ error: err.message || 'The check failed.' }));
  }
}

export const config = { maxDuration: 30 };
