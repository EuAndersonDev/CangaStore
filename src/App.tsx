import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout/Layout";
import { AboutPage } from "@/pages/AboutPage";
import { CatalogPage } from "@/pages/CatalogPage";
import { ContactPage } from "@/pages/ContactPage";
import { FaqPage } from "@/pages/FaqPage";
import { HomePage } from "@/pages/HomePage";
import { LampiaoChatPage } from "@/pages/LampiaoChatPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { TermsPage } from "@/pages/TermsPage";
import { UsageRightsPage } from "@/pages/UsageRightsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="catalogo" element={<CatalogPage />} />
        <Route path="sobre" element={<AboutPage />} />
        <Route path="contato" element={<ContactPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="chat" element={<LampiaoChatPage />} />
        <Route path="termos-de-uso" element={<TermsPage />} />
        <Route path="direitos-de-uso" element={<UsageRightsPage />} />
        <Route path="privacidade" element={<PrivacyPage />} />
        <Route path="produto/:slug" element={<ProductDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
