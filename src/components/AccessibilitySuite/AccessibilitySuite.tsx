import { useEffect } from "react";
import "./AccessibilitySuite.css";

declare global {
  interface Window {
    VLibras?: {
      Widget: new (baseUrl: string) => unknown;
    };
  }
}

const USERWAY_SCRIPT_ID = "userway-widget-script";
const USERWAY_ACCOUNT_ID = "yEO0EXPuaN";
const VLIBRAS_SCRIPT_ID = "vlibras-plugin-script";
let userwayScriptRequested = false;
let vlibrasRequested = false;

function loadScript({
  id,
  src,
  attributes,
}: {
  id: string;
  src: string;
  attributes?: Record<string, string>;
}) {
  return new Promise<void>((resolve, reject) => {
    const existingScript = document.getElementById(
      id,
    ) as HTMLScriptElement | null;

    if (existingScript) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;

    for (const [name, value] of Object.entries(attributes ?? {})) {
      script.setAttribute(name, value);
    }

    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

function injectVlibrasMarkup() {
  const container = document.getElementById("vlibras-root");

  if (!container || container.querySelector("[vw]")) {
    return;
  }

  container.innerHTML = `
    <div vw class="enabled">
      <div vw-access-button class="active"></div>
      <div vw-plugin-wrapper>
        <div class="vw-plugin-top-wrapper"></div>
      </div>
    </div>
  `;
}

export function AccessibilitySuite() {
  useEffect(() => {
    if (userwayScriptRequested) {
      return;
    }

    userwayScriptRequested = true;

    void loadScript({
      id: USERWAY_SCRIPT_ID,
      src: "https://cdn.userway.org/widget.js",
      attributes: {
        "data-account": USERWAY_ACCOUNT_ID,
      },
    }).catch(() => {
      userwayScriptRequested = false;
    });
  }, []);

  useEffect(() => {
    if (vlibrasRequested) {
      injectVlibrasMarkup();
      return;
    }

    vlibrasRequested = true;

    injectVlibrasMarkup();

    void loadScript({
      id: VLIBRAS_SCRIPT_ID,
      src: "https://vlibras.gov.br/app/vlibras-plugin.js",
    })
      .then(() => {
        injectVlibrasMarkup();

        if (window.VLibras) {
          new window.VLibras.Widget("https://vlibras.gov.br/app");
        }
      })
      .catch(() => {
        vlibrasRequested = false;
      });
  }, []);

  return <div id="vlibras-root" className="vlibras-root" aria-hidden="true" />;
}
