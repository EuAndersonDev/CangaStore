import type { FaqEntry } from "@/data/faq";
import "./FaqList.css";

/** Abre uma resposta por vez. `name` agrupa as perguntas da mesma lista. */
export function FaqList({ name, entries }: { name: string; entries: FaqEntry[] }) {
  return (
    <div className="faq-list">
      {entries.map(({ question, answer }) => (
        <details key={question} name={name}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
