import type { ReactNode } from "react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import "./InfoPage.css";

interface InfoPageProps {
  title: string;
  lead: string;
  children: ReactNode;
}

/** Página de texto: título grande e coluna de leitura, sem cartões. */
export function InfoPage({ title, lead, children }: InfoPageProps) {
  useDocumentTitle(title);

  return (
    <article className="info">
      <div className="container">
        <header className="info__head">
          <h1>{title}</h1>
          <p>{lead}</p>
        </header>
        {children}
      </div>
    </article>
  );
}

export function InfoSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="info__section">
      <h2>{title}</h2>
      <div className="info__text">{children}</div>
    </section>
  );
}
