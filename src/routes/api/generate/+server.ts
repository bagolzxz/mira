/**
 * NDJSON streaming endpoint that drives Mira's three-stage pipeline.
 *
 * The client (the /create form) opens a fetch stream and reads one JSON
 * object per line — `{ kind: 'stage' | 'tokens' | 'done' | 'error', ... }`.
 * That makes the parent feel the work happening, instead of staring at a
 * spinner for 12 seconds.
 */
import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { CreateRequestSchema } from '$lib/types';
import { generateStory } from '$lib/server/pipeline';

export const POST: RequestHandler = async ({ request }) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    throw error(400, 'Body must be valid JSON.');
  }

  const parsed = CreateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { error: 'invalid request', issues: parsed.error.issues },
      { status: 422 }
    );
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of generateStory(parsed.data)) {
          controller.enqueue(encoder.encode(JSON.stringify(event) + '\n'));
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        controller.enqueue(
          encoder.encode(JSON.stringify({ kind: 'error', message }) + '\n')
        );
      } finally {
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      'content-type': 'application/x-ndjson; charset=utf-8',
      'cache-control': 'no-store',
      'x-mira-pipeline': 'v3'
    }
  });
};
