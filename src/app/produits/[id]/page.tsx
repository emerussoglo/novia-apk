"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { getProduct } from "@/lib/products";
import { useCart } from "@/components/CartProvider";
import ProductGallery from "@/components/ProductGallery";
import { useDeliveryAvailability } from "@/hooks/useDeliveryAvailability";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = getProduct(id);
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<"details" | "specs" | "faq">("details");
  const { availableProducts, isLoading, error } = useDeliveryAvailability();

  if (!product) {
    notFound();
  }
  const isAvailable = availableProducts[product.id] === true;

  const handleAddToCart = () => {
    if (!isAvailable) return;
    for (let i = 0; i < quantity; i++) {
      addItem(product.id);
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    if (!isAvailable) return;
    for (let i = 0; i < quantity; i++) {
      addItem(product.id);
    }
    router.push("/panier");
  };

  const tabs = [
    { id: "details", label: "Détails", icon: "fa-solid fa-info-circle" },
    { id: "specs", label: "Spécifications", icon: "fa-solid fa-list-check" },
    { id: "faq", label: "FAQ", icon: "fa-solid fa-question-circle" },
  ] as const;

  return (
    <main className="product-detail-page">
        <div className="product-detail-container">
          {/* Fil d'Ariane */}
          <nav className="product-breadcrumb" aria-label="Fil d'Ariane">
            <ol className="breadcrumb-list">
              <li><Link href="/">Accueil</Link></li>
              <li><Link href="/produits">Produits</Link></li>
              <li aria-current="page">{product.category}</li>
              <li aria-current="page">{product.name}</li>
            </ol>
          </nav>

          {/* Section Principale : Image + Infos d'achat */}
          <section className="product-hero-section" aria-labelledby="product-title">
            <div className="product-hero-grid">
              {/* Colonne Gauche : Galerie d'images */}
              <div className="product-gallery-column">
                <ProductGallery product={product} placement="detail" />
              </div>

              {/* Colonne Droite : Infos produit + Achat */}
              <div className="product-info-column">
                <div className="product-header">
                  <span className="product-category-badge">{product.category}</span>
                  <button
                    type="button"
                    className="product-share-btn"
                    title="Partager"
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: product.name,
                          text: product.description,
                          url: window.location.href,
                        });
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert("Lien copié dans le presse-papiers !");
                      }
                    }}
                    aria-label="Partager ce produit"
                  >
                    <i className="fa-solid fa-share-nodes"></i>
                  </button>
                </div>

                <h1 id="product-title" className="product-title">{product.name}</h1>

                <div className="product-price-row">
                  <span className="product-price">
                    {product.price.toLocaleString("fr-FR")} FCFA
                  </span>
                  {product.badge && (
                    <span className="product-badge">{product.badge}</span>
                  )}
                </div>

                <p className="product-short-description">{product.description}</p>

                {/* Description longue si disponible */}
                {product.longDescription && (
                  <div className="product-long-description">
                    <p>{product.longDescription}</p>
                  </div>
                )}

                {/* Sélecteur de quantité + Boutons d'action */}
                <div className="product-actions">
                  <div className="quantity-stepper">
                    <label htmlFor="quantity" className="visually-hidden">Quantité</label>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Diminuer la quantité"
                      disabled={quantity <= 1}
                    >
                      <i className="fa-solid fa-minus"></i>
                    </button>
                    <input
                      type="number"
                      id="quantity"
                      value={quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 1;
                        setQuantity(Math.min(10, Math.max(1, val)));
                      }}
                      min={1}
                      max={10}
                      className="quantity-input"
                      aria-label="Quantité"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="Augmenter la quantité"
                      disabled={quantity >= 10}
                    >
                      <i className="fa-solid fa-plus"></i>
                    </button>
                  </div>

                  <div className="action-buttons">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className={`btn-add-to-cart ${added ? "added" : ""}`}
                      disabled={!isAvailable || isLoading}
                    >
                      {added
                        ? "✓ Ajouté au panier"
                        : isLoading
                        ? "Vérification..."
                        : isAvailable
                        ? "Ajouter au panier"
                        : "Bientôt disponible"}
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="btn-buy-now"
                      disabled={!isAvailable || isLoading}
                    >
                      {isLoading
                        ? "Vérification..."
                        : isAvailable
                        ? "Acheter maintenant"
                        : "Bientôt disponible"}
                    </button>
                  </div>
                </div>

                {/* Indisponibilité */}
                {!isAvailable && !isLoading && (
                  <p className="product-unavailable" role="alert">
                    {error ||
                      "Ce produit sera disponible dès que son fichier de livraison sera prêt."}
                  </p>
                )}

                {/* Garanties / Trust */}
                <div className="product-trust" role="list" aria-label="Garanties">
                  <div className="trust-item" role="listitem">
                    <i className="fa-solid fa-shield-halved trust-icon" aria-hidden="true"></i>
                    <div className="trust-content">
                      <strong>Paiement 100% sécurisé</strong>
                      <p>Cryptage SSL via Saspay et Mobile Money</p>
                    </div>
                  </div>
                  <div className="trust-item" role="listitem">
                    <i className="fa-solid fa-paper-plane trust-icon" aria-hidden="true"></i>
                    <div className="trust-content">
                      <strong>Livraison immédiate</strong>
                      <p>Recevez votre fichier par email après paiement</p>
                    </div>
                  </div>
                  <div className="trust-item" role="listitem">
                    <i className="fa-solid fa-headset trust-icon" aria-hidden="true"></i>
                    <div className="trust-content">
                      <strong>Support gratuit</strong>
                      <p>Assistance email 7j/7 pour l&apos;installation</p>
                    </div>
                  </div>
                  <div className="trust-item" role="listitem">
                    <i className="fa-solid fa-rotate-left trust-icon" aria-hidden="true"></i>
                    <div className="trust-content">
                      <strong>Satisfait ou remboursé</strong>
                      <p>14 jours pour changer d&apos;avis</p>
                    </div>
                  </div>
                </div>

                {/* Points forts rapides */}
                <ul className="product-highlights" role="list" aria-label="Points forts du produit">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} role="listitem">
                      <i className="fa-solid fa-check" aria-hidden="true"></i>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Sections de vente détaillées */}
          <section className="product-sales-sections" aria-labelledby="sales-sections-title">
            <h2 id="sales-sections-title" className="visually-hidden">Détails du produit</h2>

            {/* Onglets de navigation */}
            <div className="product-tabs" role="tablist" aria-label="Sections du produit">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-controls={`panel-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  className={`product-tab ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                >
                  <i className={tab.icon} aria-hidden="true"></i>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Panneau : Pourquoi choisir / Ce que vous obtenez / À qui s'adresse */}
            <div
              role="tabpanel"
              id="panel-details"
              aria-labelledby="tab-details"
              hidden={activeTab !== "details"}
              className="product-tab-panel"
            >
              <div className="sales-grid">
                {/* Pourquoi choisir ce produit */}
                {product.whyChoose && product.whyChoose.length > 0 && (
                  <article className="sales-section">
                    <header className="sales-section-header">
                      <i className="fa-solid fa-award sales-section-icon" aria-hidden="true"></i>
                      <h3>Pourquoi choisir ce produit ?</h3>
                    </header>
                    <ul className="sales-benefits" role="list">
                      {product.whyChoose.map((benefit, idx) => (
                        <li key={idx} role="listitem">
                          <i className="fa-solid fa-check-circle benefit-icon" aria-hidden="true"></i>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                )}

                {/* Ce que vous obtenez */}
                {product.whatYouGet && product.whatYouGet.length > 0 && (
                  <article className="sales-section">
                    <header className="sales-section-header">
                      <i className="fa-solid fa-box-open sales-section-icon" aria-hidden="true"></i>
                      <h3>Ce que vous obtenez</h3>
                    </header>
                    <ul className="sales-benefits" role="list">
                      {product.whatYouGet.map((item, idx) => (
                        <li key={idx} role="listitem">
                          <i className="fa-solid fa-check-circle benefit-icon" aria-hidden="true"></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                )}

                {/* À qui s'adresse ce produit */}
                {product.targetAudience && product.targetAudience.length > 0 && (
                  <article className="sales-section full-width">
                    <header className="sales-section-header">
                      <i className="fa-solid fa-users sales-section-icon" aria-hidden="true"></i>
                      <h3>À qui s&apos;adresse ce produit ?</h3>
                    </header>
                    <div className="target-audience-tags" role="list">
                      {product.targetAudience.map((audience, idx) => (
                        <span key={idx} className="audience-tag" role="listitem">
                          {audience}
                        </span>
                      ))}
                    </div>
                  </article>
                )}
              </div>
            </div>

            {/* Panneau : Caractéristiques techniques */}
            <div
              role="tabpanel"
              id="panel-specs"
              aria-labelledby="tab-specs"
              hidden={activeTab !== "specs"}
              className="product-tab-panel"
            >
              {product.technicalSpecs && Object.keys(product.technicalSpecs).length > 0 ? (
                <div className="specs-table-wrapper">
                  <table className="specs-table" role="table">
                    <caption className="visually-hidden">Caractéristiques techniques de {product.name}</caption>
                    <tbody>
                      {Object.entries(product.technicalSpecs).map(([key, value]) => (
                        <tr key={key}>
                          <th scope="row">{key}</th>
                          <td>{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="no-specs">Aucune caractéristique technique disponible pour ce produit.</p>
              )}
            </div>

            {/* Panneau : FAQ */}
            <div
              role="tabpanel"
              id="panel-faq"
              aria-labelledby="tab-faq"
              hidden={activeTab !== "faq"}
              className="product-tab-panel"
            >
              {product.faq && product.faq.length > 0 ? (
                <div className="product-faq" role="list">
                  {product.faq.map((item, idx) => (
                    <details key={idx} className="faq-item" role="listitem">
                      <summary className="faq-question">
                        <span>{item.question}</span>
                        <i className="fa-solid fa-chevron-down faq-toggle" aria-hidden="true"></i>
                      </summary>
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    </details>
                  ))}
                </div>
              ) : (
                <p className="no-faq">Aucune question fréquente disponible pour ce produit.</p>
              )}
            </div>
          </section>

          {/* CTA Final */}
          <section className="product-final-cta" aria-labelledby="final-cta-title">
            <h2 id="final-cta-title" className="visually-hidden">Prêt à commencer ?</h2>
            <div className="final-cta-content">
              <h3>Prêt à passer au niveau supérieur ?</h3>
              <p>Rejoignez des milliers de créateurs qui font confiance à NovaStudio pour leurs outils numériques.</p>
              <div className="final-cta-buttons">
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="btn-buy-now large"
                  disabled={!isAvailable || isLoading}
                >
                  {isLoading ? "Vérification..." : "Commander maintenant"}
                </button>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="btn-add-to-cart large"
                  disabled={!isAvailable || isLoading}
                >
                  Ajouter au panier
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
  );
}