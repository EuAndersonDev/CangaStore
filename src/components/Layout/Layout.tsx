import { Outlet, ScrollRestoration } from "react-router-dom";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { BagDrawer } from "@/components/BagDrawer/BagDrawer";
import { AccessibilitySuite } from "@/components/AccessibilitySuite/AccessibilitySuite";
import { LampiaoFloatingButton } from "@/components/LampiaoFloatingButton/LampiaoFloatingButton";
import "./Layout.css";

export function Layout() {
  return (
    <div className="layout">
      <Navbar />
      <main className="layout__main">
        <Outlet />
      </main>
      <Footer />
      <LampiaoFloatingButton />
      <AccessibilitySuite />
      <BagDrawer />
      {/* Em carga direta a key é sempre "default"; sem o pathname, uma página
          herdaria a posição de rolagem de outra. */}
      <ScrollRestoration
        getKey={({ key, pathname }) => (key === "default" ? pathname : key)}
      />
    </div>
  );
}
