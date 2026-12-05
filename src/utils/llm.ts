/**
 * OT Workbench LLM Integration
 *
 * Gemini through the site's own Vercel Function, `/api/gemini` (api/gemini.ts).
 * The Google key stays on the server: this file never sees it, and the prompts
 * live there too — the browser only sends the component, or the document text.
 *
 * Best practices implemented:
 * - Input sanitization to prevent prompt injection (again on the server)
 * - Model fallback chain (tries gemini-2.5-flash → gemini-2.0-flash → …)
 * - Strict system instructions embedded in the prompt (server side)
 * - Typed response parsing with fallback strategies
 * - Detailed error propagation for debugging
 *
 * Locally, `vite dev` has no /api: run `vercel dev` to use the AI features.
 */

const PROXY = '/api/gemini';

// Model fallback chain — try modern models first, fall back to older ones.
// api/gemini.ts only accepts these (tests/gemini/proxy.test.ts keeps them in step).
export const MODEL_CHAIN = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-pro',
];

/**
 * Sanitize user-provided text to mitigate prompt injection and control chars.
 */
function sanitizeInput(input: string, maxLength: number = 2000): string {
  if (!input) return '';
  // Strip control characters (keep newlines/tabs)
  let clean = input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  return clean.substring(0, maxLength);
}

type Task = { task: 'fmea-suggest'; component: string; function: string } | { task: 'fmea-extract'; text: string };

/**
 * Core function: ask /api/gemini for one task.
 * Tries each model in MODEL_CHAIN until one succeeds.
 */
async function callGemini(task: Task): Promise<string> {
  const errors: string[] = [];

  for (const model of MODEL_CHAIN) {
    try {
      const response = await fetch(PROXY, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...task, model }),
      });
      const data = await response.json().catch(() => null);

      if (response.ok && data) {
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          console.log(`[OT Workbench LLM] Success with model: ${model}`);
          return text;
        }
        errors.push(`${model}: Empty response from API`);
        continue;
      }

      // No JSON at all: there is no /api/gemini here (vite dev, static preview).
      if (!data) {
        throw new Error('API error: the AI assistant is not available here (run `vercel dev` locally).');
      }

      // Non-OK response — check if it's a model-not-found (404) → try next
      const errorMsg = data?.error?.message || `HTTP ${response.status}`;

      if (response.status === 404) {
        errors.push(`${model}: Not available (${errorMsg})`);
        continue; // Try next model
      }

      // For non-404 errors (auth, quota, etc.), don't keep trying
      throw new Error(`API error (${model}): ${errorMsg}`);
    } catch (err: any) {
      if (err.message?.startsWith('API error')) {
        throw err; // Re-throw non-retryable errors
      }
      errors.push(`${model}: ${err.message}`);
      continue;
    }
  }

  // All models failed
  throw new Error(
    `No available Gemini model found. Tried: ${MODEL_CHAIN.join(', ')}.\nDetails:\n${errors.join('\n')}`
  );
}

// ─── Public API ─────────────────────────────────────────────────────────────

/**
 * Suggest failure modes using Google Generative AI.
 */
export async function suggestFailureModes(
  componentName: string,
  rowFunction?: string
): Promise<string[]> {
  const cleanComponent = sanitizeInput(componentName, 200);
  const cleanFunction = sanitizeInput(rowFunction || 'Standard operation', 500);

  try {
    const text = await callGemini({ task: 'fmea-suggest', component: cleanComponent, function: cleanFunction });

    // Parse the JSON array from the response
    const cleaned = text.replace(/```json/gi, '').replace(/```/gi, '').trim();

    // Strategy 1: Direct JSON parse
    try {
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(String).slice(0, 3);
      }
    } catch {
      // JSON parse failed — try regex extraction
    }

    // Strategy 2: Extract quoted strings from possibly-truncated JSON
    // Matches complete "..." strings inside the response
    const quotedStrings = cleaned.match(/"([^"]{5,})"/g);
    if (quotedStrings && quotedStrings.length > 0) {
      return quotedStrings
        .map((s: string) => s.replace(/^"|"$/g, ''))
        .slice(0, 3);
    }

    // Strategy 3: Line-by-line fallback for plain-text responses
    return text
      .split('\n')
      .map((line: string) => line.replace(/^[-*•\d.\s"[\]]+/, '').trim())
      .filter((line: string) => line.length > 10 && !line.startsWith('{'))
      .slice(0, 3);
  } catch (error: any) {
    console.error('[OT Workbench LLM] suggestFailureModes error:', error);
    throw new Error(`Failed to generate suggestions via AI: ${error.message}`);
  }
}

/**
 * Parse raw text from a Word document and extract FMEA rows.
 */
export async function extractFMEARowsFromText(documentText: string): Promise<any[]> {
  const cleanDoc = sanitizeInput(documentText, 25000);

  try {
    const text = await callGemini({ task: 'fmea-extract', text: cleanDoc });

    const cleaned = text.replace(/```json/gi, '').replace(/```/gi, '').trim();
    const parsed = JSON.parse(cleaned);

    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch (error: any) {
    console.error('[OT Workbench LLM] extractFMEARowsFromText error:', error);
    throw new Error(`Failed to parse document text into FMEA rows: ${error.message}`);
  }
}
