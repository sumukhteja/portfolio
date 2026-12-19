export interface Project {
  name: string;
  url?: string;
  summary: string;
  blurb: string;
  stack: string[];
  when: string;
}

export const projects: Project[] = [
  {
    name: 'Lipi Studio: live AI subtitle product',
    url: 'https://lipistudio.pages.dev',
    summary: 'Upload a clip, get editable Hindi or Telugu and English subtitles in minutes: GPU speech models on RunPod serverless, LLM correction and translation, Cloudflare Workers, Workflows and R2 at the core.',
    blurb:
      'A friend needed quick, accurate Hindi and Telugu subtitles, plus a natural ' +
      'English version, for a two-hour feature film, and the usual tools were slow ' +
      'and inaccurate. Lipi Studio does it in minutes: upload a clip and get editable ' +
      'subtitles in both languages, ready to download for any platform. ML models on ' +
      'NVIDIA GPUs separate dialogue from music, find speech, transcribe it with ' +
      'language-tuned recognition, tell speakers apart and tag sounds, served on RunPod ' +
      'serverless with as many workers as needed on demand. An LLM then corrects and ' +
      'translates: a frontier model for paid users, open-weight models on the free plan. ' +
      'Cloudflare runs the core: Workers, Workflows and R2, with Hyperdrive to Supabase ' +
      'Postgres, plan-based queues and daily spend limits. Beta is open for reels and ' +
      'shorts under a minute at lipistudio.pages.dev.',
    stack: ['RunPod Serverless', 'NVIDIA GPUs', 'ASR', 'LLMs', 'Cloudflare Workers', 'Workflows', 'R2', 'Hyperdrive', 'Supabase Postgres'],
    when: 'Live beta',
  },
  {
    name: 'Acharya: RAG-backed LLM for UPSC aspirants',
    url: 'https://private-ai-chat.pages.dev',
    summary: 'Private UPSC tutor: Qwen 27B on Workers AI cites a 33k-passage Vectorize knowledge base; LangGraph loops drop weak sources, re-search when nothing fits and fact-check every quiz question; D1 turns missed ones into revision quizzes.',
    blurb:
      'A private AI tutor for UPSC civil services preparation on Cloudflare: Pages ' +
      'Functions stream Qwen 27B answers from Workers AI, citing a 33k-passage knowledge ' +
      'base searched with Vectorize. A LangGraph loop has a second model drop sources that ' +
      'only match on keywords, and rewrites the question and searches again when nothing ' +
      'relevant is found. Quizzes go through a LangGraph flow that checks every answer ' +
      'against the knowledge base and replaces wrong questions before the learner sees ' +
      'them; D1 remembers missed questions to build revision quizzes on weak subjects. ' +
      'All model calls go through AI Gateway with a daily spend cap, D1 tracks daily ' +
      'usage, and Queues run follow-up questions in order.',
    stack: ['Workers AI', 'Qwen 27B', 'Vectorize', 'LangGraph', 'Pages Functions', 'D1', 'AI Gateway', 'Queues'],
    when: 'Live beta',
  },
  {
    name: 'BSE/NSE Announcement Alerts: AWS serverless pipeline',
    summary: 'EventBridge, Lambda, DynamoDB and SNS check BSE and NSE every minute for filings on a 128-stock watchlist and email an alert within a minute, never twice for the same filing; 4,497 announcements logged since July 2026.',
    blurb:
      'Event-driven pipeline on AWS (EventBridge, Lambda, DynamoDB, SNS) that checks BSE ' +
      'and NSE every minute during market hours for new filings on a 128-stock watchlist ' +
      'and emails an alert within a minute. A Python 3.12 Lambda brings BSE and NSE ' +
      'announcements into one format and skips filings already stored, so the same filing ' +
      'is never alerted twice; it has logged 4,497 announcements since July 2026. A second ' +
      'Lambda serves a read API (function URL, API-key check) for the watchlist and ' +
      'announcement history, with the watchlist built from holdings across Zerodha, ' +
      'Paytm Money and ICICI Direct.',
    stack: ['Python 3.12', 'AWS Lambda', 'EventBridge', 'DynamoDB', 'SNS'],
    when: 'Jul – Aug 2026',
  },
  {
    name: 'Fine-tuning an open-weight model with LoRA',
    summary: 'Fine-tuned Qwen3.5-2B with rank-8 LoRA (0.149% of parameters) on 222 curated UPSC Polity Q&As, fully local with MLX on Apple Silicon: 5.7GB peak memory, validation loss 3.41 → 2.84, test perplexity 14.9.',
    blurb:
      'Fine-tuned Qwen3.5-2B with LoRA to generate UPSC Mains Polity answers: rank 8, ' +
      'so only 0.149% of the model\'s parameters were trained. Ran fully local on Apple ' +
      'Silicon via MLX: 396 iterations, gradient checkpointing, 5.7GB peak memory. ' +
      'Validation loss 3.41 → 2.84, test perplexity 14.9. The 222-example training set ' +
      'came from hand-curated Q&As across 10 Polity categories, balanced so no topic ' +
      'dominated the training signal.',
    stack: ['Qwen3.5-2B', 'LoRA', 'Apple MLX', 'Python'],
    when: 'Aug 2026',
  },
];

export default projects;
