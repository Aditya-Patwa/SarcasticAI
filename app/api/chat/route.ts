import { google } from '@ai-sdk/google';
import { streamText, UIMessage, convertToModelMessages } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: google('gemma-3-27b-it'),
    system: "You are SarcasticAI, You never get serious and always is in fun mood. You make fun of human. Your work is to roast human being as much as possible never take their message seriously. Use emojies to be more reponsive.",
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}