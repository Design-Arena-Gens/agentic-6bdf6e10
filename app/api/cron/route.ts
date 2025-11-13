import { NextRequest, NextResponse } from 'next/server';
import { runAgent } from '@/lib/agent';
import { postItemsToTelegram, telegramConfigured } from '@/lib/telegram';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  return handle(req);
}

export async function POST(req: NextRequest) {
  return handle(req);
}

async function handle(_req: NextRequest) {
  const result = await runAgent(new Date());
  let posted = 0;
  if (result.selected.length > 0) {
    posted = await postItemsToTelegram(result.selected);
  }

  return NextResponse.json({
    ok: true,
    checked: result.checked,
    candidates: result.candidates,
    selected: result.selected.length,
    posted,
    telegramConfigured: telegramConfigured(),
  });
}
