import { LampiaoChatPanel } from "@/components/LampiaoChatPanel/LampiaoChatPanel";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import "./LampiaoChatPage.css";

export function LampiaoChatPage() {
  useDocumentTitle("Converse com o Lampião");

  return (
    <section className="chat-page container">
      <h1 className="sr-only">Converse com o Lampião</h1>
      <LampiaoChatPanel fullscreen />
    </section>
  );
}
