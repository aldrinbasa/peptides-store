import { createBrowserRouter } from "react-router-dom";
import SiteLayout from "./components/layout/SiteLayout";

import HomePage from "./pages/Home.page";
import ProductsPage from "./pages/Products.page";
import ContactPage from "./pages/Contact.page";
import CalculatorPage from "./pages/Calculator.page";
import COAPage from "./pages/COA.page";
import FAQPage from "./pages/FAQ.page";
import GuidesPage from "./pages/Guides.page";
import ArticlesPage from "./pages/Articles.page";
import TrackPage from "./pages/Track.page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <SiteLayout>
        <HomePage />
      </SiteLayout>
    ),
  },
  {
    path: "/products",
    element: (
      <SiteLayout>
        <ProductsPage />
      </SiteLayout>
    ),
  },
  {
    path: "/contact",
    element: (
      <SiteLayout>
        <ContactPage />
      </SiteLayout>
    ),
  },
  {
    path: "/calculator",
    element: (
      <SiteLayout>
        <CalculatorPage />
      </SiteLayout>
    ),
  },
  {
    path: "/coa",
    element: (
      <SiteLayout>
        <COAPage />
      </SiteLayout>
    ),
  },
  {
    path: "/faq",
    element: (
      <SiteLayout>
        <FAQPage />
      </SiteLayout>
    ),
  },
  {
    path: "/guides",
    element: (
      <SiteLayout>
        <GuidesPage />
      </SiteLayout>
    ),
  },
  {
    path: "/articles",
    element: (
      <SiteLayout>
        <ArticlesPage />
      </SiteLayout>
    ),
  },
  {
    path: "/track",
    element: (
      <SiteLayout>
        <TrackPage />
      </SiteLayout>
    ),
  },
]);
