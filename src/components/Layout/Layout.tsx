import { Outlet } from "react-router-dom";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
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
    </div>
  );
}
