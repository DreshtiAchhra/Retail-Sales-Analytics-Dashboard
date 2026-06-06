import { useState } from "react";
import Sidebar from "./components/Sidebar";
import RevenuePage from "./components/pages/RevenuePage";
import ProductsPage from "./components/pages/ProductsPage";
import BrandsPage from "./components/pages/BrandsPage";
import CategoriesPage from "./components/pages/CategoriesPage";
import CustomersPage from "./components/pages/CustomersPage";
import MarketGapPage from "./components/pages/MarketGapPage";
import GrowthPage from "./components/pages/GrowthPage";

const pages = {
  revenue: <RevenuePage />,
  products: <ProductsPage />,
  brands: <BrandsPage />,
  categories: <CategoriesPage />,
  customers: <CustomersPage />,
  marketgap: <MarketGapPage />,
  growth: <GrowthPage />,
};

export default function App() {
  const [active, setActive] = useState("revenue");
  return (
    <div style={{ display: "flex", fontFamily: "'DM Sans', sans-serif", background: "#f8f7ff", minHeight: "100vh" }}>
      <Sidebar active={active} onSelect={setActive} />
      <main style={{ marginLeft: "250px", flex: 1, padding: "32px", minHeight: "100vh" }}>
        {pages[active]}
      </main>
    </div>
  );
}