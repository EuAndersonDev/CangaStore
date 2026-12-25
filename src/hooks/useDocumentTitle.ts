import { useEffect } from "react";

const DEFAULT_TITLE = "Canga Store | Pratas Artesanais Nordestinas";

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Canga Store` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
