import { NextResponse } from 'next/server';
import { extractContextFromMessage, runChatAssistantTurn } from '@/lib/chat-agent';
import {
  appendChatMessage,
  createClientLead,
  getChatSessionWithMessages,
  getOrCreateChatSession,
  getProperties,
  isDatabaseConfigured,
  updateChatSessionContext,
} from '@/lib/db';
import type { ChatMessage, ChatSavedContext } from '@/types/property';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const visitorToken = searchParams.get('visitorToken')?.trim();

  if (!visitorToken) {
    return NextResponse.json({ error: 'visitorToken is required.' }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      session: null,
      messages: [],
      persistenceAvailable: false,
    });
  }

  try {
    const session = await getChatSessionWithMessages(visitorToken);
    return NextResponse.json({
      session,
      messages: session?.messages ?? [],
      persistenceAvailable: true,
    });
  } catch (error) {
    console.warn('Chat history unavailable; falling back to local session:', error);
    return NextResponse.json({
      session: null,
      messages: [],
      persistenceAvailable: false,
    });
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const visitorToken = String(body.visitorToken ?? '').trim();
  const message = String(body.message ?? '').trim();

  if (!visitorToken || !message) {
    return NextResponse.json(
      { error: 'visitorToken and message are required.' },
      { status: 400 }
    );
  }

  const dbAvailable = isDatabaseConfigured();
  const allProperties = await getProperties();

  if (!dbAvailable) {
    const clientContext = (body.clientContext as ChatSavedContext | undefined) ?? {};
    const contextPatch = extractContextFromMessage(message, clientContext);
    const mergedContext = { ...clientContext, ...contextPatch };
    const clientHistory = Array.isArray(body.clientHistory)
      ? (body.clientHistory as ChatMessage[])
      : [];

    const turn = await runChatAssistantTurn({
      message,
      history: clientHistory,
      context: mergedContext,
      allProperties,
      leadAlreadyCaptured: false,
    });

    return NextResponse.json({
      reply: turn.reply,
      savedContext: mergedContext,
      leadCaptured: false,
      persistenceAvailable: false,
    });
  }

  try {
    const session = await getOrCreateChatSession(visitorToken);
    const contextPatch = extractContextFromMessage(message, session.savedContext);
    const mergedContext: ChatSavedContext = {
      ...session.savedContext,
      ...contextPatch,
    };

    await appendChatMessage(session.id, 'user', message);

    if (Object.keys(contextPatch).length > 0) {
      await updateChatSessionContext(session.id, contextPatch);
    }

    const turn = await runChatAssistantTurn({
      message,
      history: session.messages ?? [],
      context: mergedContext,
      allProperties,
      leadAlreadyCaptured: session.leadCaptured,
    });

    let leadCaptured = session.leadCaptured;
    if (turn.leadToCapture && !session.leadCaptured) {
      await createClientLead({
        sessionId: session.id,
        source: 'chat_agent',
        fullName: turn.leadToCapture.fullName,
        phone: turn.leadToCapture.phone,
        email: turn.leadToCapture.email ?? null,
        intent: turn.leadToCapture.intent,
        preferredLocation: turn.leadToCapture.preferredLocation ?? null,
        budgetRange: turn.leadToCapture.budgetRange ?? null,
        timeline: turn.leadToCapture.timeline ?? null,
        notes: turn.leadToCapture.notes ?? null,
      });
      leadCaptured = true;
      await updateChatSessionContext(session.id, mergedContext, true);
    }

    const assistantMessage = await appendChatMessage(
      session.id,
      'assistant',
      turn.reply
    );

    return NextResponse.json({
      reply: turn.reply,
      message: assistantMessage,
      savedContext: mergedContext,
      leadCaptured,
      persistenceAvailable: true,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      {
        error:
          'Unable to process chat request right now. You can also WhatsApp us on +254 721 426 508.',
      },
      { status: 500 }
    );
  }
}
