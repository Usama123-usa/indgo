import express from 'express';
import rateLimit from 'express-rate-limit';
import { generateChatbotReply, streamChatbotReply, FALLBACK_REPLY } from './services/openaiChatbotService.js';
import { sendContactEmail } from './services/contactEmailService.js';
import { loadServerEnv } from './services/envService.js';

loadServerEnv();

const app = express();
const port = Number(process.env.API_PORT || 3001);

app.use(express.json({ limit: '16kb' }));

app.get('/health', (_req, res) => {
  res.json({ status: true });
});

app.post(
  '/chatbot/message',
  rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
  }),
  async (req, res) => {
    try {
      const reply = await generateChatbotReply(req.body?.message, req.body?.history);
      res.json({ status: true, reply });
    } catch (error) {
      if (error.code === 'EMPTY_MESSAGE') {
        return res.status(400).json({
          status: false,
          reply: 'Please enter a message.',
        });
      }

      if (error.code === 'MISSING_OPENAI_API_KEY') {
        return res.status(500).json({
          status: false,
          reply: 'Chatbot is not configured yet. Please contact our team for more details.',
        });
      }

      if (error.code === 'DOCUMENT_MISSING' || error.code === 'DOCUMENT_EMPTY') {
        return res.status(500).json({
          status: false,
          reply: 'Company information is not available right now. Please contact our team for more details.',
        });
      }

      console.error('OpenAI chatbot error:', error);
      return res.status(502).json({
        status: false,
        reply: 'Chatbot is temporarily unavailable. Please try again later or contact our team for more details.',
      });
    }
  },
);

app.post(
  '/chatbot/stream',
  rateLimit({ windowMs: 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false }),
  async (req, res) => {
    let started = false;
    const send = (payload) => res.write(`data: ${JSON.stringify(payload)}\n\n`);
    const begin = () => {
      if (started) return;
      started = true;
      res.status(200);
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();
    };

    try {
      await streamChatbotReply(req.body?.message, req.body?.history, (delta) => {
        begin();
        send({ delta });
      });
      begin();
      send({ done: true });
      res.end();
    } catch (error) {
      console.error('OpenAI chatbot stream error:', error.message);
      if (started) {
        send({ done: true });
        return res.end();
      }
      const status = error.code === 'EMPTY_MESSAGE' ? 400 : error.status === 429 ? 429 : 502;
      return res.status(status).json({
        status: false,
        reply: error.code === 'EMPTY_MESSAGE' ? 'Please enter a message.' : FALLBACK_REPLY,
      });
    }
  },
);

app.post(
  '/contact/message',
  rateLimit({ windowMs: 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false }),
  async (req, res) => {
    try {
      await sendContactEmail(req.body || {});
      res.json({ status: true });
    } catch (error) {
      if (error.code === 'MISSING_FIELDS') {
        return res.status(400).json({ status: false, error: error.message });
      }
      if (error.code === 'MISSING_SMTP_CONFIG') {
        return res.status(500).json({ status: false, error: 'Email service is not configured yet.' });
      }
      console.error('Contact email error:', error);
      res.status(502).json({ status: false, error: 'Failed to send email. Please try again or contact us directly.' });
    }
  },
);

app.listen(port, () => {
  console.log(`Chatbot API running on http://127.0.0.1:${port}`);
});
