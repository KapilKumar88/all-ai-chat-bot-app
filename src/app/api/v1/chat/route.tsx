import { ollama } from "ollama-ai-provider-v2";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import serverSideConfig from "@/config/server-side.config";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: ollama(serverSideConfig.AI_MODELS.OLLAMA.MODEL),
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
