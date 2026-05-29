import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LampiaoChatPanel } from "@/components/LampiaoChatPanel/LampiaoChatPanel";
import "./LampiaoFloatingButton.css";

export function LampiaoFloatingButton() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) {
      return;
    }

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="lampiao-floating"
        aria-label="Abrir assistente Lampião"
        title="Falar com Lampião"
        onClick={() => {
          const shouldOpenChatPage = window.matchMedia(
            "(max-width: 1024px), (pointer: coarse)",
          ).matches;

          if (shouldOpenChatPage) {
            navigate("/chat");
            return;
          }

          setOpen(true);
        }}
      >
        <img
          src="/images/lampiao-chatbot-icon.svg"
          alt="Ícone do assistente Lampião"
          className="lampiao-floating__icon"
        />
      </button>

      {open && (
        <div
          className="lampiao-modal-overlay"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <section
            className="lampiao-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Chatbot Lampião"
            onClick={(event) => event.stopPropagation()}
          >
            <LampiaoChatPanel onClose={() => setOpen(false)} />
          </section>
        </div>
      )}
    </>
  );
}
