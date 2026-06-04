import { systemPrompt } from "./systemPrompt";
import type { Stage } from "./stage";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

const DEEPSEEK_API_KEY = "sk-58d2139d7701467ca05d060b56c3ed91";
const DEEPSEEK_BASE_URL = "https://api.deepseek.com";

export async function callDeepSeekClient(
  messages: ChatMessage[],
  stage: Stage
): Promise<string> {
  const stageContext: ChatMessage = {
    role: "system",
    content: `当前用户处于「${stage === "freshman" ? "大一/大二" : stage === "junior" ? "大三" : "大四/研究生"}」阶段。请针对该阶段提供合适的建议。`,
  };

  const allMessages: ChatMessage[] = [
    { role: "system", content: systemPrompt },
    stageContext,
    ...messages,
  ];

  const response = await fetch(`${DEEPSEEK_BASE_URL}/v1/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: allMessages,
      stream: false,
      temperature: 0.7,
      max_tokens: 2048,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`DeepSeek API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "抱歉，我暂时无法回复，请稍后再试。";
}
