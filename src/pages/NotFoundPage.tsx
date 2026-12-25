import { Link } from "react-router-dom";
import { InfoPage } from "@/components/InfoPage/InfoPage";

export function NotFoundPage() {
  return (
    <InfoPage
      title="Página não encontrada"
      lead="O endereço pode ter mudado ou a peça saiu do catálogo."
    >
      <div className="info__actions">
        <Link to="/catalogo" className="btn-red">
          VER CATÁLOGO
        </Link>
        <Link to="/" className="info__link">
          Voltar ao início
        </Link>
      </div>
    </InfoPage>
  );
}
