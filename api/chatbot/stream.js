import { streamChatbotReply, FALLBACK_REPLY } from '../../client/server/services/openaiChatbotService.js';
import { loadServerEnv } from '../../client/server/services/envService.js';

loadServerEnv();

const WINDOW_MS = 60 * 1000;
const LIMIT = 20;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const record = hits.get(ip) || { count: 0, resetAt: now + WINDOW_MS };
  if (record.resetAt <= now) {
    record.count = 0;
    record.resetAt = now + WINDOW_MS;
  }
  record.count += 1;
  hits.set(ip, record);
  return record.count > LIMIT;
}

function sendJson(res, statusCode, body) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { status: false, reply: 'Method not allowed.' });
  }

  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    return sendJson(res, 429, { status: false, reply: 'Please wait a moment before sending another message.' });
  }

  let started = false;
  const send = (payload) => res.write(`data: ${JSON.stringify(payload)}\n\n`);
  const begin = () => {
    if (started) return;
    started = true;
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('X-Accel-Buffering', 'no');
  };

  try {
    await streamChatbotReply(req.body?.message, req.body?.history, (delta) => {
      begin();
      send({ delta });
    });
    begin();
    send({ done: true });
    return res.end();
  } catch (error) {
    console.error('Vercel OpenAI chatbot stream error:', error.message);
    if (started) {
      send({ done: true });
      return res.end();
    }
    return sendJson(res, error.code === 'EMPTY_MESSAGE' ? 400 : 502, {
      status: false,
      reply: error.code === 'EMPTY_MESSAGE' ? 'Please enter a message.' : FALLBACK_REPLY,
    });
  }
}
