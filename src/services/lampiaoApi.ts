import { LAMPIAO_SYSTEM_PROMPT } from "@/config/lampiaoChatbot";

export type LampiaoRole = "user" | "assistant";

export interface LampiaoMessage {
  role: LampiaoRole;
  content: string;
}

interface GroqChoice {
  message?: {
    content?: string;
  };
}

interface GroqResponse {
  choices?: GroqChoice[];
}

export async function askLampiao(messages: LampiaoMessage[]): Promise<string> {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("Chave de API ausente. Configure VITE_GROQ_API_KEY no arquivo .env.");
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      max_tokens: 500,
      messages: [
        {
          role: "system",
          content: LAMPIAO_SYSTEM_PROMPT,
        },
        ...messages,
      ],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Falha na API do Lampião (${response.status}): ${text}`);
  }

  const data = (await response.json()) as GroqResponse;
  const answer = data.choices?.[0]?.message?.content?.trim();

  if (!answer) {
    throw new Error("A API não retornou resposta do assistente.");
  }

  return answer;
}
