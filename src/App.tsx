import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { ScrollToTopWrapper } from "@/components/ScrollToTopWrapper";
import Index from "./pages/Index";
import Services from "./pages/Services";
import AboutDayane from "./pages/AboutDayane";
import Blog from "./pages/Blog";
import ProcedureDetail from "./pages/ProcedureDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTopWrapper>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/servicos" element={<Services />} />
            <Route path="/procedimentos/:slug" element={<ProcedureDetail />} />
            <Route path="/sobre-dayane" element={<AboutDayane />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ScrollToTopWrapper>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
