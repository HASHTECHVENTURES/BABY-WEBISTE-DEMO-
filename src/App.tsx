import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Index from "./pages/Index";
import About from "./pages/About";
import Brand from "./pages/Brand";
import Products from "./pages/Products";
import OralHygiene from "./pages/OralHygiene";
import Manufacturing from "./pages/Manufacturing";
import Certifications from "./pages/Certifications";
import Export from "./pages/Export";
import ParentingGuide from "./pages/ParentingGuide";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/brand" element={<Brand />} />
            <Route path="/products" element={<Products />} />
            <Route path="/oral-hygiene" element={<OralHygiene />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/export" element={<Export />} />
            <Route path="/parenting-guide" element={<ParentingGuide />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
