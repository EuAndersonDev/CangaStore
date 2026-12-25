import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { MAX_QTY, useBag } from "@/bag/bag";
import { ProductImage } from "@/components/ProductImage/ProductImage";
import { WhatsAppButton } from "@/components/WhatsAppButton/WhatsAppButton";
import { formatCurrency } from "@/utils/formatCurrency";
import { buildBagMessage, buildWhatsAppLink } from "@/utils/whatsapp";
import "./BagDrawer.css";

export function BagDrawer() {
  const { lines, total, isOpen, close, setQty } = useBag();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      className="bag"
      aria-labelledby="bag-title"
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="bag__panel">
        <header className="bag__head">
          <h2 id="bag-title">Sua sacola</h2>
          <button
            type="button"
            className="bag__close"
            onClick={close}
            aria-label="Fechar sacola"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path
                d="M5 5l14 14M19 5L5 19"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="bag__empty">
            <p>
              Nenhuma peça por aqui. Junte as que você gostou e mande tudo em
              uma mensagem só.
            </p>
            <Link to="/catalogo" className="btn-red" onClick={close}>
              VER CATÁLOGO
            </Link>
          </div>
        ) : (
          <>
            <ul className="bag__list">
              {lines.map(({ product, size, qty, slug }) => (
                <li key={`${slug}-${size}`} className="bag__item">
                  <Link
                    to={`/produto/${slug}`}
                    onClick={close}
                    className="bag__thumb"
                    aria-label={`Ver ${product.name}`}
                  >
                    <ProductImage src={product.images[0]} alt="" />
                  </Link>
                  <div className="bag__info">
                    <h3>{product.name}</h3>
                    {product.category === "Anéis" && (
                      <p className="bag__size">
                        {size ? `Aro ${size}` : "Aro a confirmar"}
                      </p>
                    )}
                    <div className="bag__qty">
                      <button
                        type="button"
                        onClick={() => setQty(slug, size, qty - 1)}
                        aria-label={
                          qty === 1
                            ? `Remover ${product.name}`
                            : `Diminuir quantidade de ${product.name}`
                        }
                      >
                        −
                      </button>
                      <span aria-live="polite">{qty}</span>
                      <button
                        type="button"
                        disabled={qty >= MAX_QTY}
                        onClick={() => setQty(slug, size, qty + 1)}
                        aria-label={`Aumentar quantidade de ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <p className="bag__price">
                    {formatCurrency(product.price * qty)}
                  </p>
                </li>
              ))}
            </ul>

            <footer className="bag__foot">
              <p className="bag__total">
                <span>Total das peças</span>
                <strong>{formatCurrency(total)}</strong>
              </p>
              <p className="bag__note">
                O frete e o prazo são confirmados na conversa, antes de fechar.
              </p>
              <WhatsAppButton
                href={buildWhatsAppLink(buildBagMessage(lines, total))}
                label="ENVIAR PEDIDO NO WHATSAPP"
                fullWidth
                large
              />
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
