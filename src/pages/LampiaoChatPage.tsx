import { LampiaoChatPanel } from "@/components/LampiaoChatPanel/LampiaoChatPanel";
import "./pages.css";

export function LampiaoChatPage() {
  return (
    <section className="page-section page-section--top lampiao-chat-page">
      <div className="container lampiao-chat-page__container">
        <LampiaoChatPanel fullscreen />
      </div>
    </section>
  );
}
