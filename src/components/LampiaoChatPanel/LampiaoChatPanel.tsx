import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { LAMPIAO_STRATEGIC_QUESTIONS } from "@/config/lampiaoChatbot";
import { askLampiao } from "@/services/lampiaoApi";
import type { LampiaoMessage } from "@/services/lampiaoApi";
import "./LampiaoChatPanel.css";

interface LampiaoChatPanelProps {
  onClose?: () => void;
  fullscreen?: boolean;
}

const initialAssistantMessage: LampiaoMessage = {
  role: "assistant",
  content:
    "Oi, eu sou o Lampião. Posso te ajudar a escolher joias em prata 925 com base no seu estilo e ocasião.",
};

export function LampiaoChatPanel({
  onClose,
  fullscreen = false,
}: LampiaoChatPanelProps) {
  const [messages, setMessages] = useState<LampiaoMessage[]>([
    initialAssistantMessage,
  ]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chips = useMemo(() => LAMPIAO_STRATEGIC_QUESTIONS.slice(0, 4), []);

  const sendMessage = async (content: string) => {
    const trimmed = content.trim();

    if (!trimmed || sending) {
      return;
    }

    const userMessage: LampiaoMessage = { role: "user", content: trimmed };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setDraft("");
    setSending(true);
    setError(null);

    try {
      const answer = await askLampiao(nextMessages);
      setMessages((prev) => [...prev, { role: "assistant", content: answer }]);
    } catch (err) {
      const text =
        err instanceof Error
          ? err.message
          : "Não foi possível responder agora.";
      setError(text);
    } finally {
      setSending(false);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(draft);
  };

  return (
    <section
      className={`lampiao-chat${fullscreen ? " lampiao-chat--fullscreen" : ""}`}
    >
      <header className="lampiao-chat__header">
        <strong>Lampião</strong>
        <span>Consultor em prata 925 e estilo</span>
        {onClose && (
          <button
            type="button"
            className="lampiao-chat__close"
            onClick={onClose}
            aria-label="Fechar chat"
          >
            ×
          </button>
        )}
      </header>

      <div className="lampiao-chat__messages" aria-live="polite">
        {messages.map((message, index) => (
          <article
            key={`${message.role}-${index}`}
            className={`lampiao-chat__bubble lampiao-chat__bubble--${message.role}`}
          >
            {message.content}
          </article>
        ))}

        {sending && (
          <p className="lampiao-chat__typing">Lampião está pensando...</p>
        )}
        {error && <p className="lampiao-chat__error">{error}</p>}
      </div>

      <div className="lampiao-chat__chips">
        {chips.map((question) => (
          <button
            key={question}
            type="button"
            className="lampiao-chat__chip"
            onClick={() => void sendMessage(question)}
          >
            {question}
          </button>
        ))}
      </div>

      <form className="lampiao-chat__form" onSubmit={onSubmit}>
        <input
          type="text"
          className="lampiao-chat__input"
          placeholder="Escreva sua pergunta"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          disabled={sending}
        />
        <button
          type="submit"
          className="lampiao-chat__send"
          disabled={sending || !draft.trim()}
        >
          Enviar
        </button>
      </form>
    </section>
  );
}
