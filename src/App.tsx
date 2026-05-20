import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import ArticlePage from "./pages/ArticlePage";
import Auth from "./pages/Auth";
import Biblioteca from "./pages/Biblioteca";
import SearchResults from "./pages/SearchResults";
import NotFound from "./pages/NotFound";
import UpdatePassword from "./pages/UpdatePassword";
import Admin from "./pages/Admin";
import Manifesto from "./pages/Manifesto";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/article/:id" element={<ArticlePage />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/update-password" element={<UpdatePassword />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/biblioteca" element={<Biblioteca />} />
              <Route path="/busca" element={<SearchResults />} />
              <Route path="/manifesto" element={<Manifesto />} />
              <Route path="/editorial" element={<Manifesto />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
